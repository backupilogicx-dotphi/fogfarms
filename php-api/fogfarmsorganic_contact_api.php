<?php
// Save at https://ilogicx.com/fogfarmsorganic_contact_api.php

// CORS Headers to allow your static/Next.js site to communicate with this script
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Content-Type: application/json; charset=UTF-8");

// Handle preflight OPTIONS requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
  http_response_code(200);
  exit();
}

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require 'PHPMailer/src/Exception.php';
require 'PHPMailer/src/PHPMailer.php';
require 'PHPMailer/src/SMTP.php';

if ($_SERVER["REQUEST_METHOD"] === "POST") {
  // Get JSON data from the request body
  $json = file_get_contents("php://input");
  $data = json_decode($json, true);

  if (!$data || !is_array($data)) {
    http_response_code(400);
    echo json_encode(["success" => false, "message" => "No data received"]);
    exit;
  }

  $rawName     = trim($data['name'] ?? '');
  $rawEmail    = trim($data['email'] ?? '');
  $rawPhone    = trim($data['phone'] ?? '');
  $rawService  = trim($data['service'] ?? '');
  $rawTimeslot = trim($data['timeslot'] ?? '');
  $rawDate     = trim($data['date'] ?? '');
  $rawMembers  = trim((string)($data['members'] ?? ''));
  $rawSubject  = trim($data['subject'] ?? '');
  $rawMessage  = trim($data['message'] ?? '');

  $hasValidEmail = $rawEmail !== '' && filter_var($rawEmail, FILTER_VALIDATE_EMAIL);

  if ($rawName === '' || ($rawPhone === '' && !$hasValidEmail)) {
    http_response_code(400);
    echo json_encode(["success" => false, "message" => "Valid name and phone or email are required"]);
    exit;
  }

  $name     = htmlspecialchars($rawName, ENT_QUOTES, 'UTF-8');
  $email    = htmlspecialchars($hasValidEmail ? $rawEmail : 'Not provided', ENT_QUOTES, 'UTF-8');
  $phone    = htmlspecialchars($rawPhone !== '' ? $rawPhone : 'Not provided', ENT_QUOTES, 'UTF-8');
  $service  = htmlspecialchars($rawService, ENT_QUOTES, 'UTF-8');
  $timeslot = htmlspecialchars($rawTimeslot, ENT_QUOTES, 'UTF-8');
  $date     = htmlspecialchars($rawDate, ENT_QUOTES, 'UTF-8');
  $members  = htmlspecialchars($rawMembers, ENT_QUOTES, 'UTF-8');
  $subject  = htmlspecialchars($rawSubject !== '' ? $rawSubject : 'Enquiry from Fog Farms Organic', ENT_QUOTES, 'UTF-8');
  $message  = htmlspecialchars($rawMessage !== '' ? $rawMessage : 'NA', ENT_QUOTES, 'UTF-8');

  $optionalRows = '';
  if ($service !== '') {
    $optionalRows .= "
              <tr>
                <th style=\"padding: 11px 14px; border: 1px solid #d8eadb; text-align: left; color: #173929; background-color: #f4f9f5;\">Service / Experience</th>
                <td style=\"padding: 11px 14px; border: 1px solid #d8eadb; color: #1d3928; font-weight: 600;\">$service</td>
              </tr>";
  }
  if ($timeslot !== '') {
    $optionalRows .= "
              <tr>
                <th style=\"padding: 11px 14px; border: 1px solid #d8eadb; text-align: left; color: #173929; background-color: #f4f9f5;\">Preferred Time Slot</th>
                <td style=\"padding: 11px 14px; border: 1px solid #d8eadb; color: #334155;\">$timeslot</td>
              </tr>";
  }
  if ($date !== '') {
    $optionalRows .= "
              <tr>
                <th style=\"padding: 11px 14px; border: 1px solid #d8eadb; text-align: left; color: #173929; background-color: #f4f9f5;\">Preferred Date</th>
                <td style=\"padding: 11px 14px; border: 1px solid #d8eadb; color: #334155;\">$date</td>
              </tr>";
  }
  if ($members !== '') {
    $optionalRows .= "
              <tr>
                <th style=\"padding: 11px 14px; border: 1px solid #d8eadb; text-align: left; color: #173929; background-color: #f4f9f5;\">Members</th>
                <td style=\"padding: 11px 14px; border: 1px solid #d8eadb; color: #334155;\">$members</td>
              </tr>";
  }

  $year = date("Y");
  $timestamp = date("Y-m-d H:i:s");

  $mail = new PHPMailer(true);

  try {
    // --- SMTP CONFIGURATION ---
    $mail->isSMTP();
    $mail->Host       = 'mymail.ilogicx.com';
    $mail->SMTPAuth   = true;
    $mail->Username   = 'info@mymail.ilogicx.com';
    $mail->Password   = 'nV(yPS$}EoAP4,}D';
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
    $mail->Port       = 587;
    $mail->CharSet    = 'UTF-8';

    $mail->setFrom('info@mymail.ilogicx.com', 'Fog Farms Organic');
    $mail->isHTML(true);

    // --- 1. THANK YOU EMAIL TO THE USER (when email is provided) ---
    if ($hasValidEmail) {
      $mail->addReplyTo('futureofgardening@gmail.com', 'Fog Farms Organic');
      $mail->addAddress($rawEmail, $rawName);
      $mail->Subject = 'Thank You for Contacting Fog Farms Organic';

      $mail->Body = "
        <div style=\"font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; color: #173929; max-width: 620px; margin: 0 auto; border: 1px solid #d8eadb; border-radius: 12px; overflow: hidden; box-shadow: 0 6px 18px rgba(23, 57, 41, 0.08); background-color: #ffffff;\">
          <div style=\"background: linear-gradient(135deg, #173929 0%, #245c3c 100%); background-color: #173929; padding: 28px 24px; text-align: center; border-bottom: 4px solid #9cf41a;\">
            <p style=\"color: #9cf41a; margin: 0 0 6px 0; font-size: 11px; font-weight: 700; letter-spacing: 1.4px; text-transform: uppercase;\">Fog Farms Organic</p>
            <h1 style=\"color: #ffffff; margin: 0; font-size: 22px; font-weight: 700;\">Enquiry &amp; Booking Request Received</h1>
            <p style=\"color: #dcfce7; margin: 6px 0 0 0; font-size: 12px;\">Farm Stay &bull; Camping &bull; Celebrations &bull; Eco-Tourism (Igatpuri, Nashik)</p>
          </div>
          <div style=\"padding: 32px 28px; background-color: #ffffff;\">
            <p style=\"font-size: 15px; line-height: 1.65; margin-top: 0; color: #173929;\">Dear <strong>$name</strong>,</p>
            <p style=\"font-size: 15px; line-height: 1.65; color: #334155;\">Thank you for reaching out to <strong>Fog Farms Organic</strong> (managed by NATGREEN AGRO TOURISM PVT. LTD.). We have received your enquiry regarding <strong>&ldquo;$subject&rdquo;</strong>.</p>
            <p style=\"font-size: 15px; line-height: 1.65; color: #334155;\">Our hospitality team is reviewing your request and will get in touch with you shortly to assist with your visit and stay details.</p>

            <div style=\"margin: 24px 0; padding: 18px 20px; background-color: #f4f9f5; border: 1px solid #d8eadb; border-left: 4px solid #245c3c; border-radius: 8px;\">
              <p style=\"margin: 0; font-size: 12px; font-weight: 700; letter-spacing: 0.5px; text-transform: uppercase; color: #173929;\">Summary of Your Submission</p>
              <p style=\"margin: 10px 0 0 0; font-size: 14px; line-height: 1.6; color: #334155; white-space: pre-wrap;\">$message</p>
            </div>

            <div style=\"margin: 24px 0 0 0; padding: 16px 20px; background-color: #eef7f0; border: 1px solid #cce3d1; border-radius: 8px;\">
              <p style=\"margin: 0 0 6px 0; font-size: 13px; font-weight: 700; color: #173929;\">Need immediate booking assistance?</p>
              <p style=\"margin: 0; font-size: 13px; line-height: 1.6; color: #334155;\">
                Call / WhatsApp: <a href=\"tel:+919771835358\" style=\"color: #245c3c; font-weight: 600; text-decoration: none;\">+91-9771835358</a><br>
                Email: <a href=\"mailto:futureofgardening@gmail.com\" style=\"color: #245c3c; font-weight: 600; text-decoration: none;\">futureofgardening@gmail.com</a>
              </p>
            </div>

            <p style=\"font-size: 15px; line-height: 1.65; margin: 26px 0 0 0; color: #173929;\">Warm regards,<br><strong>Fog Farms Organic Hospitality Team</strong></p>
          </div>
          <div style=\"background-color: #f4f9f5; padding: 18px 24px; text-align: center; color: #64748b; font-size: 12px; border-top: 1px solid #d8eadb; line-height: 1.5;\">
            <strong style=\"color: #173929;\">Fog Farms Organic (NATGREEN AGRO TOURISM PVT. LTD.)</strong><br>
            Sakur, Igatpuri, Nashik, Maharashtra - 422502, India<br>
            &copy; $year Fog Farms Organic (<a href=\"https://fogfarmsorganic.com\" style=\"color: #245c3c; text-decoration: none;\">fogfarmsorganic.com</a>). All rights reserved.
          </div>
        </div>";

      $mail->send();
    }

    // --- 2. NOTIFICATION EMAIL TO ADMINS ---
    $mail->clearAddresses();
    $mail->clearReplyTos();
    if ($hasValidEmail) {
      $mail->addReplyTo($rawEmail, $rawName);
    } else {
      $mail->addReplyTo('futureofgardening@gmail.com', 'Fog Farms Organic');
    }
    $mail->addAddress('futureofgardening@gmail.com'); // Website Admin Email
    $mail->addAddress('backupilogicx@gmail.com');     // Backup Admin Email
    $mail->Subject = "New Fog Farms Enquiry: $name - $subject";

    $mail->Body = "
        <div style=\"font-family: 'Segoe UI', Arial, sans-serif; line-height: 1.6; color: #173929; max-width: 640px; margin: 0 auto; border: 1px solid #d8eadb; border-radius: 10px; overflow: hidden; background-color: #ffffff;\">
          <div style=\"background: linear-gradient(135deg, #173929 0%, #245c3c 100%); background-color: #173929; padding: 20px 24px; border-bottom: 4px solid #9cf41a;\">
            <p style=\"color: #9cf41a; margin: 0 0 4px 0; font-size: 11px; font-weight: 700; letter-spacing: 1.2px; text-transform: uppercase;\">Fog Farms Organic</p>
            <h2 style=\"color: #ffffff; margin: 0; font-size: 20px;\">New Website Enquiry / Booking Request</h2>
          </div>
          <div style=\"padding: 24px; background-color: #ffffff;\">
            <table style=\"width: 100%; border-collapse: collapse; border: 1px solid #d8eadb; font-size: 14px;\">
              <tr>
                <th style=\"padding: 11px 14px; border: 1px solid #d8eadb; text-align: left; width: 160px; color: #173929; background-color: #f4f9f5;\">Name</th>
                <td style=\"padding: 11px 14px; border: 1px solid #d8eadb; color: #173929; font-weight: 600;\">$name</td>
              </tr>
              <tr>
                <th style=\"padding: 11px 14px; border: 1px solid #d8eadb; text-align: left; color: #173929; background-color: #f4f9f5;\">Email</th>
                <td style=\"padding: 11px 14px; border: 1px solid #d8eadb;\">$email</td>
              </tr>
              <tr>
                <th style=\"padding: 11px 14px; border: 1px solid #d8eadb; text-align: left; color: #173929; background-color: #f4f9f5;\">Phone</th>
                <td style=\"padding: 11px 14px; border: 1px solid #d8eadb;\"><a href=\"tel:$phone\" style=\"color: #245c3c; text-decoration: none;\">$phone</a></td>
              </tr>
              <tr>
                <th style=\"padding: 11px 14px; border: 1px solid #d8eadb; text-align: left; color: #173929; background-color: #f4f9f5;\">Subject</th>
                <td style=\"padding: 11px 14px; border: 1px solid #d8eadb; color: #334155;\">$subject</td>
              </tr>
              $optionalRows
            </table>
            <div style=\"margin-top: 20px; padding: 16px 18px; border: 1px solid #d8eadb; border-left: 4px solid #245c3c; background-color: #f4f9f5; border-radius: 6px;\">
              <h4 style=\"margin: 0 0 8px 0; font-size: 13px; text-transform: uppercase; letter-spacing: 0.5px; color: #173929;\">Message / Details</h4>
              <p style=\"margin: 0; white-space: pre-wrap; font-size: 14px; color: #173929;\">$message</p>
            </div>
            <p style=\"font-size: 11px; color: #64748b; margin-top: 22px; margin-bottom: 0;\">Submitted via fogfarmsorganic.com on $timestamp</p>
          </div>
        </div>";

    $mail->send();

    echo json_encode(["success" => true, "message" => "Emails sent successfully"]);
  } catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["success" => false, "message" => "Mailer Error: " . $mail->ErrorInfo]);
  }
} else {
  http_response_code(405);
  echo json_encode(["success" => false, "message" => "Method not allowed"]);
}

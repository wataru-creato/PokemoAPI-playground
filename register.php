<?php
session_start();
require_once "db.php";

$NewUser = "";
$json = file_get_contents("php://input");
$data = json_decode($json, true);

if (isset($data["register"])) {
    $user = trim($data["user"]);
    $pass = trim($data["pass"]);

    if (!empty($user) && !empty($pass)) {
        $hash = password_hash($pass, PASSWORD_DEFAULT);
        $NewUser = htmlspecialchars($user, ENT_QUOTES, "UTF-8");
        try {
            $sql = "INSERT INTO users (username,password_hash) VALUES (:username,:password_hash)";
            $stmt = $pdo->prepare($sql);
            $stmt->execute([
                ":username" => $data["user"],
                ":password_hash" => $hash
            ]);

            echo json_encode([
                "status" => "success",
                "message" => "登録に成功しました."
            ]);
            exit;

        } catch (PDOException $e) {
            if ($e->getCode() == 23000) {
                echo json_encode([
                    "status" => "error",
                    "message" => "そのユーザ名は使われています"
                ]);
                exit;
            }
            echo json_encode([
                "status" => "error",
                "message" => "データベースエラー"
            ]);
            exit;
        }

    } else {
        echo json_encode([
            "status" => "error",
            "message" => "ユーザ名とパスワードは必須です"
        ]);
        exit;
    }

} else {
    echo json_encode([
        "status" => "error",
        "message" => "リクエスト形式が不正です"
    ]);
}

?>
<?php
session_start();
header("Content-Type:application/json");


$error = "";
require_once "db.php";
$json = file_get_contents("php://input");
$data = json_decode($json, true);

if (!isset($data["user"],$data["pass"])) {
    echo json_encode([
                    "status"=>"error",
                    "message"=>"リクエスト形式が不正です."
                ]) ;
                exit;
    } 
    
    
    $user = trim($data["user"]);
    $pass = trim($data["pass"]);

    if (!empty($user) && !empty($pass)) {

        try {
            $sql = "SELECT*FROM users WHERE username=:username";
            $stmt = $pdo->prepare($sql);
            $stmt->execute([
                ":username" => $user
            ]);
            $row = $stmt->fetch(PDO::FETCH_ASSOC);

                if ($row && password_verify($pass, $row["password_hash"])) {
                    $_SESSION["login_user"] = $row["username"];
                    $_SESSION["user_id"] = $row["id"]; 
                    echo json_encode([
                    "status" => "success",
                    "message" => "ログインに成功しました."
                    ]);
                  
                    }else{
                        echo json_encode([
                            "status"=>"error",
                            "message"=>"ユーザ名またはパスワードが違います."
                        ]);
                    
                    }

        } catch (PDOException $e) {
            echo json_encode([
                "status" => "error",
                "message" => $e->getMessage()
            ]);
        }
        exit;
    }    
?>


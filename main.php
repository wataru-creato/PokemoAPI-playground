<?php 
session_start();
header("Content-Type: application/json");

// echo json_encode([
//     "session_id" => session_id(),
//     "session" => $_SESSION
// ]);
// exit;


require_once "db.php";

if(!isset($_SESSION["login_user"])){
    echo json_encode([
        "status"=>"error",
        "message"=>"not login"
    ]);
    exit;

}
$json=file_get_contents("php://input");
$data=json_decode($json,true);

if(!isset($data["pokemon_id"])){
    echo json_encode([
        "status"=> "error",
        "message"=> "no pokemon id"
    ]);
    exit;
}

$user_id=$_SESSION["user_id"];
$pokemon_id=$data["pokemon_id"];

$sql="SELECT 1 FROM favorites WHERE user_id=:user_id AND pokemon_id=:pokemon_id";
$stmt=$pdo->prepare($sql);
$stmt->execute([
    ":user_id"=>$user_id,
    ":pokemon_id"=>$pokemon_id
]);

if($stmt->fetch()){
    $sql_del="DELETE FROM favorites WHERE user_id=:user_id AND pokemon_id=:pokemon_id";
    $stmt=$pdo->prepare($sql_del);
    $stmt->execute([
        ":user_id"=>$user_id,
        ":pokemon_id"=> $pokemon_id
    ]);
    echo json_encode([
            "status"=> "success",
            "favorite"=> false
        ]);
}else{
    $sql_ins="INSERT INTO favorites (user_id,pokemon_id) VALUES (:user_id,:pokemon_id)";
    $stmt=$pdo->prepare($sql_ins);
    $stmt->execute([
        ":user_id"=>$user_id,
        ":pokemon_id"=> $pokemon_id
        ]);

       echo json_encode([
            "status"=> "success",
            "favorite"=> true
        ]);

}
exit;
?>
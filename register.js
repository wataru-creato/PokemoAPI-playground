document.getElementById("registerBtn").addEventListener("click",async()=>{
    const user=document.getElementById("user").value;
    const pass=document.getElementById("pass").value;

    const newData={
        register:true,
        user:user,
        pass:pass
    };

    const res= await fetch("register.php",{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify(newData)
    });
    console.log(JSON.stringify(newData));
    const data=await res.json();
    console.log(data);
    if(data.status==="success"){
        alert("新規登録に成功しました");
    }else{
        alert(data.message);
    }
});
 
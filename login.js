document.getElementById("loginBtn").addEventListener("click",async()=>{
    const user=document.getElementById("user").value;
    const pass=document.getElementById("pass").value;

    const bodyData={
        login:true,
        user:user,
        pass:pass
    };

    const res=await fetch("login.php",{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify(bodyData),

    });
    console.log(JSON.stringify(bodyData));

    const data=await res.json();
    console.log(data);

    if(data.status==="success"){
        alert("ログインに成功しました！");
        window.location.href="main.html";
    }else{
        alert(data.message); 

    }

});

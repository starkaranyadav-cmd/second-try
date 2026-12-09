
    function reg(event){
      event.preventDefault();

      // Name validation
      let name=document.getElementById("name").value;
      let namerule=/^[A-Za-z]{2,20}$/;
      if(!namerule.test(name)){
          document.getElementById("nameError").innerHTML="Invalid Name";
          document.getElementById("nameError").style.color="white";
          document.getElementById("nameError").style.backgroundColor="red";
      } else {
          document.getElementById("nameError").innerHTML="";
      }

      // Email validation
      let email=document.getElementById("email").value;
      let emailrule=/^[\w.-]+@[A-Za-z]+\.[A-Za-z]{2,}$/;
      if(!emailrule.test(email)){
          document.getElementById("emailError").innerHTML="Invalid Email";
          document.getElementById("emailError").style.color="white";
          document.getElementById("emailError").style.backgroundColor="red";
      } else {
          document.getElementById("emailError").innerHTML="";
      }

      // Mobile validation (10 digits)
      let mobile=document.getElementById("mobile").value;
      let mobilerule=/^[0-9]{10}$/;
      if(!mobilerule.test(mobile)){
          document.getElementById("mobileError").innerHTML="Invalid Mobile";
          document.getElementById("mobileError").style.color="white";
          document.getElementById("mobileError").style.backgroundColor="red";
      } else {
          document.getElementById("mobileError").innerHTML="";
      }

      // Password validation (min 8 chars, at least 1 letter + 1 number)
      let pass=document.getElementById("pass").value;
      
      if(!pass.length()==8){
          document.getElementById("passError").innerHTML="Weak Password";
          document.getElementById("passError").style.color="white";
          document.getElementById("passError").style.backgroundColor="red";
      } else {
          document.getElementById("passError").innerHTML="";
      }

      // Confirm Password validation (must match password)
      let conpass=document.getElementById("conpass").value;
      if(conpass !== pass){
          document.getElementById("conpassError").innerHTML="Password not matched";
          document.getElementById("conpassError").style.color="white";
          document.getElementById("conpassError").style.backgroundColor="red";
      } else {
          document.getElementById("conpassError").innerHTML="";
      }
    }

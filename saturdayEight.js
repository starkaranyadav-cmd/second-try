// ***************************slider start ******************************


    var images = ["pic1.jpeg", "pic2.jpeg", "pic3.jpeg", "pic4.jpeg" ,"img1.jpeg","img2.jpeg"];
    var index = 0;
    document.getElementById("slider").src = images[index];
    function next() {
        index++;
        if (index == images.length) {
            index = 0;
        }
        document.getElementById("slider").src = images[index];
    }

    function pre() {
        index--;
        if (index < 0) {
            index = images.length - 1;

        }
        document.getElementById("slider").src = images[index];
    }


    //******************************************slider end*******************************

    //*************************************  form validation start ***********************

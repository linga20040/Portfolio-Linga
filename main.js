 var typed = new Typed('#element', {
      strings: ['Web Developer',  'Frontend Developer'],
      typeSpeed: 100,
      backSpeed: 100,
      backDelay: 1000,
      loop:true
    });


/**output */

document.getElementById("output").innerHTML =
    "<h3>User Data</h3>" +
    "Name: " + name + "<br>" +
    "Email: " + email + "<br>" +
    "Message: " + message;

    
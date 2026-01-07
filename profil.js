document.getelementbyid('contactForm').addeventlistener('submit',function(e){
    e.preventdefault();
    alert('Terima kasih!');
    this.reset();
});
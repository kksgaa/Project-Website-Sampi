    $(document).ready(function(){

        // Efek Navbar & Parallax Hero
        $(window).scroll(function(){
            if($(window).scrollTop() > 50) { $(".navbar").addClass("scrolled"); } 
            else { $(".navbar").removeClass("scrolled"); }
            var scrolled = $(window).scrollTop();
            $(".hero-background").css("transform", "translateY(" + (scrolled * 0.4) + "px) scale(1.05)");
        });

        // === LOGIKA REVIEWS BINTANG SVG ===
        let selectedRating = 0;
        $('.star-btn').on('mouseenter', function() {
            let val = $(this).data('value');
            $('.star-btn').each(function() {
                if ($(this).data('value') <= val) { $(this).addClass('hover-star'); } 
                else { $(this).removeClass('hover-star'); }
            });
            $('#rating-text').text(val + ' / 5').css('color', '#facc15');
        });

        $('.star-rating-input').on('mouseleave', function() {
            $('.star-btn').removeClass('hover-star');
            if (selectedRating === 0) { $('#rating-text').text('0 / 5').css('color', '#aaa'); } 
            else { $('#rating-text').text(selectedRating + ' / 5').css('color', '#eab308'); }
        });

        $('.star-btn').on('click', function() {
            selectedRating = $(this).data('value');
            $('#rev-rating').val(selectedRating); 
            $('.star-btn').each(function() {
                if ($(this).data('value') <= selectedRating) { $(this).addClass('active-star'); } 
                else { $(this).removeClass('active-star'); }
            });
            checkFormValidity();
        });

        $('#rev-text').on('input', function() {
            let length = $(this).val().length;
            let counter = $('#char-count');
            counter.text(length + ' karakter');
            if (length >= 20) { counter.css('color', '#4a7c59'); } 
            else { counter.css('color', 'red'); }
            checkFormValidity();
        });
        
            // === LOGIKA FAQ ACCORDION (HANYA MUNCUL JAWABAN SAAT DIKLIK) ===
            if ($("#faq-accordion").length) {
                $("#faq-accordion").accordion({
                    collapsible: true,  // Memungkinkan semua tab tertutup
                    active: false,       // Memulai dengan semua tab tertutup
                    heightStyle: "content",
                    animate: 300         // Kecepatan animasi buka-tutup
                });
            }

        $('#rev-name').on('input', checkFormValidity);

        function checkFormValidity() {
            let name = $('#rev-name').val().trim();
            let textLen = $('#rev-text').val().length;
            let rating = $('#rev-rating').val();
            if (name !== "" && textLen >= 20 && rating > 0) {
                $('#submit-review-btn').prop('disabled', false).addClass('active-btn');
            } else {
                $('#submit-review-btn').prop('disabled', true).removeClass('active-btn');
            }
        }

        // FORM WHATSAPP (KONTAK)
        $('#whatsapp-form').submit(function(e) {
            e.preventDefault();
            const targetNumber = "62885876271184"; 
            let name = $('#wa-name').val();
            let phone = $('#wa-phone').val();
            let subject = $('#wa-subject').val();
            let message = $('#wa-message').val();
            
            let textMessage = `*Halo Admin Bukit Sampi!*%0A%0A`;
            textMessage += `Saya ingin mengirimkan pesan terkait *${subject}*.%0A%0A`;
            textMessage += `*Detail Pengirim:*%0A- Nama: ${name}%0A- HP: ${phone}%0A%0A`;
            textMessage += `*Pesan:*%0A${message}`;
            
            window.open(`https://wa.me/${targetNumber}?text=${textMessage}`, '_blank');
            this.reset();
        });
    });
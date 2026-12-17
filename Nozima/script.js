$(document).ready(function () {
    let favorites = [];

    // 1. Jonli qidiruv (Live Search)
    function filterTours() {
        let searchText = $("#search-input").val().toLowerCase().trim();
        let activeFilter = $(".filter-btn.active").data("filter");
        let visibleCount = 0;

        $(".tour-card").each(function () {
            let card = $(this);
            let title = card.data("title").toLowerCase();
            let category = card.data("category");
            let id = card.data("id");

            // Qidiruv matniga mosligini tekshirish
            let matchesSearch = title.includes(searchText);

            // Kategoriya yoki sevimlilarga mosligini tekshirish
            let matchesCategory = false;
            if (activeFilter === "all") {
                matchesCategory = true;
            } else if (activeFilter === "favorites") {
                matchesCategory = favorites.includes(id);
            } else {
                matchesCategory = (category === activeFilter);
            }

            if (matchesSearch && matchesCategory) {
                card.fadeIn(200);
                visibleCount++;
            } else {
                card.hide();
            }
        });

        // Agar hech narsa topilmasa xabarni ko'rsatish
        if (visibleCount === 0) {
            $("#no-results").fadeIn(200);
        } else {
            $("#no-results").hide();
        }
    }

    // Qidiruv maydoniga yozganda ishlaydi
    $("#search-input").on("keyup", function () {
        filterTours();
    });

    // Qidiruv tugmasini bosganda turlar bo'limiga tushish
    $("#search-btn").on("click", function () {
        filterTours();
        $("html, body").animate({
            scrollTop: $("#tours").offset().top - 80
        }, 500);
    });

    // 2. Kategoriya tugmalari orqali filtrlash
    $(".filter-btn").on("click", function () {
        $(".filter-btn").removeClass("active");
        $(this).addClass("active");
        filterTours();
    });

    // 3. Sevimlilar (Yurakcha) funksiyasi
    $(".like-btn").on("click", function () {
        let btn = $(this);
        let id = btn.data("id");
        let icon = btn.find("i");

        if (favorites.includes(id)) {
            // Ro'yxatdan o'chirish
            favorites = favorites.filter(item => item !== id);
            btn.removeClass("liked");
            icon.removeClass("fa-solid").addClass("fa-regular");
        } else {
            // Ro'yxatga qo'shish
            favorites.push(id);
            btn.addClass("liked");
            icon.removeClass("fa-regular").addClass("fa-solid");
        }

        // Hisoblagichlarni yangilash
        $("#fav-count").text(favorites.length);
        $("#filter-fav-count").text(favorites.length);

        // Agar hozir "Sevimlilar" filtri ochiq bo'lsa, ro'yxatni darhol yangilash
        if ($(".filter-btn.active").data("filter") === "favorites") {
            filterTours();
        }
    });

    // Yuqori menyudagi yurakcha tugmasini bosganda sevimlilarga o'tish
    $("#fav-btn").on("click", function () {
        $(".filter-btn").removeClass("active");
        $('.filter-btn[data-filter="favorites"]').addClass("active");
        filterTours();
        $("html, body").animate({
            scrollTop: $("#tours").offset().top - 80
        }, 500);
    });

    // 4. "Batafsil" modal oynasini ochish
    $(".detail-btn").on("click", function () {
        let title = $(this).data("title");
        let price = $(this).data("price");
        let duration = $(this).data("duration");
        let details = $(this).data("details");

        $("#modal-tour-title").text(title);
        $("#modal-tour-price").text(price);
        $("#modal-tour-duration").text(duration);
        $("#modal-tour-desc").text(details);

        // Modal ichidagi bron tugmasiga tur nomini biriktirish
        $("#modal-book-now").data("tour", title);

        $("#detail-modal").css("display", "flex").hide().fadeIn(200);
    });

    // Batafsil oynasi ichidan "Ushbu turni bron qilish" bosilganda
    $("#modal-book-now").on("click", function () {
        let selectedTour = $(this).data("tour");
        $("#detail-modal").fadeOut(150);
        openBookingModal(selectedTour);
    });

    // 5. "Bron qilish" modal oynasini ochish
    function openBookingModal(tourName) {
        $("#booking-form").show();
        $("#booking-success").hide();
        $("#booking-form")[0].reset();

        if (tourName) {
            $("#tour-select").val(tourName);
        }

        $("#booking-modal").css("display", "flex").hide().fadeIn(200);
    }

    $(".book-btn").on("click", function () {
        let tourName = $(this).data("tour");
        openBookingModal(tourName);
    });

    $("#open-booking-nav").on("click", function () {
        openBookingModal();
    });

    // 6. Bron qilish formasini yuborish
    $("#booking-form").on("submit", function (e) {
        e.preventDefault();

        let tour = $("#tour-select").val();
        let name = $("#client-name").val().trim();
        let phone = $("#client-phone").val().trim();
        let date = $("#travel-date").val();
        let people = $("#people-count").val();

        if (name === "" || phone === "" || date === "") {
            alert("Iltimos, barcha maydonlarni to‘ldiring!");
            return;
        }

        $("#success-text").html(
            `Hurmatli <strong>${name}</strong>, sizning <strong>"${tour}"</strong> yo‘nalishi bo‘yicha <strong>${date}</strong> sanasiga (${people} kishi) buyurtmangiz qabul qilindi. Tez orada <strong>${phone}</strong> raqamiga qo‘ng‘iroq qilamiz.`
        );

        $("#booking-form").fadeOut(200, function () {
            $("#booking-success").fadeIn(200);
        });
    });

    // 7. Modal oynalarni yopish
    $(".close-modal").on("click", function () {
        let target = $(this).data("target");
        $(target).fadeOut(200);
    });

    // Modal tashqarisiga bosilganda yopish
    $(window).on("click", function (e) {
        if ($(e.target).hasClass("modal")) {
            $(".modal").fadeOut(200);
        }
    });
});
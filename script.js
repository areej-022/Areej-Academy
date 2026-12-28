/* Areej Academy - JavaScript */


/* قائمة الهاتف */

const menuToggle = document.querySelector("[data-menu-toggle]");
const navbar = document.querySelector("[data-menu]");

if (menuToggle && navbar) {

    menuToggle.addEventListener("click", function () {

        navbar.classList.toggle("open");

        const isOpen = navbar.classList.contains("open");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.textContent = isOpen ? "✕" : "☰";

    });

}


/* فلترة الدورات */

const filterButtons = document.querySelectorAll(".filter-btn");
const courseCards = document.querySelectorAll("#courseList .course-card");
const noCourses = document.getElementById("noCourses");

if (filterButtons.length > 0) {

    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            // Remove active class from all buttons
            filterButtons.forEach(function (btn) {
                btn.classList.remove("active");
            });

            // Add active class to selected button
            button.classList.add("active");

            const selectedCategory = button.dataset.filter;

            let visibleCount = 0;

            courseCards.forEach(function (card) {

                const cardCategory = card.dataset.category;

                if (
                    selectedCategory === "all" ||
                    cardCategory === selectedCategory
                ) {

                    card.style.display = "block";
                    visibleCount++;

                } else {

                    card.style.display = "none";

                }

            });

            if (noCourses) {
                noCourses.hidden = visibleCount !== 0;
            }

        });

    });

}


/* 3. Course Details */

const coursesData = {

    web: {
        title: "تطوير مواقع الويب",
        english: "Web Development",
        category: "Programming",
        description: "تعلم إنشاء وتصميم المواقع الإلكترونية باستخدام HTML وCSS وJavaScript، وابدأ رحلتك في عالم تطوير الويب.",
        level: "مبتدئ | Beginner",
        duration: "6 أسابيع | 6 Weeks",
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900",
        topics: [
            "مقدمة في تطوير الويب",
            "أساسيات HTML",
            "تنسيق الصفحات باستخدام CSS",
            "أساسيات JavaScript",
            "إنشاء مشروع موقع إلكتروني"
        ]
    },

    design: {
        title: "التصميم الجرافيكي",
        english: "Graphic Design",
        category: "Design",
        description: "اكتشف مبادئ التصميم الجرافيكي وتعلم استخدام الألوان والخطوط والعناصر البصرية لإنشاء تصاميم إبداعية.",
        level: "مبتدئ | Beginner",
        duration: "5 أسابيع | 5 Weeks",
        image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=900",
        topics: [
            "مبادئ التصميم",
            "نظرية الألوان",
            "التعامل مع الخطوط",
            "تصميم المنشورات",
            "إنشاء مشروع تصميم"
        ]
    },

    business: {
        title: "إدارة المشاريع",
        english: "Project Management",
        category: "Business",
        description: "تعلم أساسيات التخطيط والتنظيم وإدارة الوقت والموارد لتحقيق أهداف المشاريع بكفاءة.",
        level: "متوسط | Intermediate",
        duration: "4 أسابيع | 4 Weeks",
        image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=900",
        topics: [
            "مقدمة في إدارة المشاريع",
            "تحديد أهداف المشروع",
            "التخطيط والتنظيم",
            "إدارة الوقت",
            "متابعة وتقييم المشروع"
        ]
    },

    marketing: {
        title: "التسويق الرقمي",
        english: "Digital Marketing",
        category: "Marketing",
        description: "تعلم أساسيات التسويق الرقمي والترويج للمنتجات والخدمات عبر الإنترنت.",
        level: "مبتدئ | Beginner",
        duration: "5 أسابيع | 5 Weeks",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900",
        topics: [
            "مقدمة في التسويق الرقمي",
            "التسويق عبر وسائل التواصل",
            "إنشاء المحتوى",
            "التسويق الإلكتروني",
            "تحليل نتائج الحملات"
        ]
    },

    javascript: {
        title: "أساسيات JavaScript",
        english: "JavaScript Basics",
        category: "Programming",
        description: "تعلم أساسيات JavaScript واستخدامها لإضافة التفاعل والوظائف إلى صفحات الويب.",
        level: "متوسط | Intermediate",
        duration: "4 أسابيع | 4 Weeks",
        image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=900",
        topics: [
            "المتغيرات وأنواع البيانات",
            "الشروط والحلقات",
            "الدوال",
            "التعامل مع عناصر HTML",
            "الأحداث والتفاعل"
        ]
    },

    uiux: {
        title: "تصميم واجهات المستخدم",
        english: "UI/UX Design",
        category: "Design",
        description: "تعرف على مبادئ تجربة المستخدم وتصميم واجهات سهلة الاستخدام وجذابة.",
        level: "متوسط | Intermediate",
        duration: "6 أسابيع | 6 Weeks",
        image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=900",
        topics: [
            "مقدمة في UI وUX",
            "دراسة احتياجات المستخدم",
            "إنشاء Wireframes",
            "تصميم الواجهات",
            "اختبار تجربة المستخدم"
        ]
    },

    leadership: {
        title: "القيادة وإدارة الفرق",
        english: "Leadership & Team Management",
        category: "Business",
        description: "طور مهارات القيادة والتواصل والعمل الجماعي وإدارة الفرق لتحقيق الأهداف المشتركة.",
        level: "متوسط | Intermediate",
        duration: "4 أسابيع | 4 Weeks",
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=900",
        topics: [
            "مفهوم القيادة",
            "التواصل الفعال",
            "العمل الجماعي",
            "حل المشكلات",
            "إدارة الفرق"
        ]
    },

    social: {
        title: "إدارة وسائل التواصل",
        english: "Social Media Management",
        category: "Marketing",
        description: "تعلم تخطيط المحتوى وإدارة حسابات التواصل الاجتماعي وبناء حضور رقمي فعال.",
        level: "مبتدئ | Beginner",
        duration: "3 أسابيع | 3 Weeks",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900",
        topics: [
            "منصات التواصل الاجتماعي",
            "تخطيط المحتوى",
            "إدارة الحسابات",
            "تصميم المنشورات",
            "تحليل التفاعل"
        ]
    }

};


/* Display Selected Course */

const detailTitle = document.getElementById("detailTitle");

if (detailTitle) {

    const params = new URLSearchParams(window.location.search);

    const courseId = params.get("course") || "web";

    const course = coursesData[courseId] || coursesData.web;

    document.getElementById("detailTitle").textContent = course.title;

    document.getElementById("detailEnglish").textContent = course.english;

    document.getElementById("detailCategory").textContent = course.category;

    document.getElementById("detailDescription").textContent = course.description;

    document.getElementById("detailLevel").textContent = course.level;

    document.getElementById("detailDuration").textContent = course.duration;

    document.getElementById("detailImage").src = course.image;

    document.getElementById("detailImage").alt = course.english;

    const topicsList = document.getElementById("detailTopics");

    topicsList.innerHTML = "";

    course.topics.forEach(function (topic) {

        const item = document.createElement("li");

        item.textContent = topic;

        topicsList.appendChild(item);

    });

    document.getElementById("enrollLink").href =
        "register.html?course=" + encodeURIComponent(courseId);

}


/* 4. Registration Form Validation */

const registerForm = document.getElementById("registerForm");

if (registerForm) {

    const formMessage = document.getElementById("formMessage");

    const courseSelect = document.getElementById("course");

    const params = new URLSearchParams(window.location.search);

    const selectedCourse = params.get("course");

    if (
        selectedCourse &&
        courseSelect.querySelector('option[value="' + selectedCourse + '"]')
    ) {
        courseSelect.value = selectedCourse;
    }

    registerForm.addEventListener("submit", function (event) {

        event.preventDefault();

        formMessage.textContent = "";

        formMessage.className = "form-message";

        if (!registerForm.checkValidity()) {

            registerForm.reportValidity();

            return;

        }

        formMessage.textContent =
            "تم إرسال طلبك بنجاح! شكرًا لانضمامك إلى Areej Academy.";

        formMessage.classList.add("success");

        registerForm.reset();

    });

}


const screens = document.querySelectorAll(".screen");

function showScreen(id) {
    screens.forEach(screen => screen.classList.remove("active"));
    const target = document.getElementById(id);

    if (target) {
        target.classList.add("active");
        window.scrollTo({ top: 0, behavior: "smooth" });
    }
}

const accounts = [
    { id: 1, name: "سارة", username: "@sarah_daily", bio: "يومياتي وأشياء تصير لي بدون تخطيط", followers: 2450 },
    { id: 2, name: "فهد", username: "@fahad_view", bio: "أشارك رأيي في كل شيء تقريبًا", followers: 1820 },
    { id: 3, name: "نورة", username: "@noura_notes", bio: "طالبة جامعية وأحاول أرتب حياتي", followers: 3200 },
    { id: 4, name: "عبدالله", username: "@abdullah_now", bio: "أخبار وقضايا مجتمعية", followers: 4100 },
    { id: 5, name: "ريم", username: "@reem_talks", bio: "مساحة سوالف وآراء مختلفة", followers: 1950 },
    { id: 6, name: "تركي", username: "@turki_tech", bio: "تقنية وأجهزة وتجارب شخصية", followers: 2780 },
    { id: 7, name: "لمى", username: "@lama_life", bio: "أشياء بسيطة من يومي", followers: 1340 },
    { id: 8, name: "محمد", username: "@mohammed_says", bio: "نقاشات اجتماعية ومواضيع تهمنا", followers: 3650 },
    { id: 9, name: "جود", username: "@joud_reads", bio: "كتب وأفلام وأشياء تستاهل النقاش", followers: 980 },
    { id: 10, name: "خالد", username: "@khaled_sport", bio: "رياضة وكورة وسوالف المدرجات", followers: 5200 },
    { id: 11, name: "مي", username: "@mai_cafe", bio: "قهوة ومطاعم وتجارب يومية", followers: 1650 },
    { id: 12, name: "راكان", username: "@rakan_news", bio: "أتابع الترندات وأتحقق من الأخبار", followers: 2900 }
];

let posts = [
    {
        id: 1, accountId: 1, name: "سارة", username: "@sarah_daily",
        content: "طلعت أخلص مشوار بسيط ورجعت بعد ثلاث ساعات. ليه كل مشوار بسيط عندنا يتحول لمهمة يوم كامل؟",
        likes: 86, comments: ["ههههه فعلًا", "خصوصًا إذا فيه زحمة"], reposts: 12, liked: false, reposted: false, type: "society"
    },
    {
        id: 2, accountId: 3, name: "نورة", username: "@noura_notes",
        content: "الجامعة شيء غريب، محاضرة وحدة ممكن ترفع معنوياتي أسبوع ومحاضرة ثانية تخليني أعيد التفكير في تخصصي كله.",
        likes: 134, comments: ["أحس الكلام موجه لي", "خصوصًا وقت الاختبارات"], reposts: 27, liked: false, reposted: false, type: "society"
    },
    {
        id: 3, accountId: 2, name: "فهد", username: "@fahad_view",
        content: "مو كل شخص يتأخر بالرد يعني يسحب عليك. أحيانًا الواحد يكون مشغول أو ببساطة يحتاج يبعد عن الجوال شوي.",
        likes: 72, comments: ["صحيح بس فيه فرق بين الانشغال والتجاهل"], reposts: 15, liked: false, reposted: false, type: "society"
    },
    {
        id: 4, accountId: 11, name: "مي", username: "@mai_cafe",
        content: "أبي أفهم ليه القهوة اللي أشربها بالمقهى ألذ من نفس القهوة إذا سويتها بالبيت؟ الموضوع صار شخصي.",
        likes: 203, comments: ["المكان له دور", "يمكن لأن أحد غيرك يسويها"], reposts: 34, liked: false, reposted: false, type: "society"
    },
    {
        id: 5, accountId: 4, name: "عبدالله", username: "@abdullah_now",
        content: "هل تتفقون إن بعض الوظائف تطلب خبرة سنوات من حديث التخرج؟ طيب من وين يجيب الخبرة إذا ما أحد عطاه فرصة؟",
        likes: 310, comments: ["هذي فعلًا مشكلة", "نحتاج فرص تدريب أكثر"], reposts: 91, liked: false, reposted: false, type: "society"
    },
    {
        id: 6, accountId: 7, name: "لمى", username: "@lama_life",
        content: "أحلى شعور لما أرجع البيت بعد يوم طويل وألقى كل شيء هادي، لا مواعيد ولا مشاوير ولا أحد مستعجلني.",
        likes: 165, comments: ["الهدوء نعمة", "خصوصًا بعد أسبوع اختبارات"], reposts: 22, liked: false, reposted: false, type: "society"
    },
    {
        id: 7, accountId: 8, name: "محمد", username: "@mohammed_says",
        content: "سؤال للنقاش: هل تشوفون إن السوشال ميديا قرّبت الناس من بعض أو خلت علاقاتنا سطحية أكثر؟",
        likes: 240, comments: ["الاثنين مع بعض", "حسب طريقة استخدام الشخص"], reposts: 48, liked: false, reposted: false, type: "society"
    },
    {
        id: 8, accountId: 5, name: "ريم", username: "@reem_talks",
        content: "أحيانًا أحس الناس صارت تحكم على حياة غيرها من كم صورة تنزلها. محد يعرف وش يصير خلف الكواليس.",
        likes: 198, comments: ["أتفق، مو كل شيء ينشاف هو الحقيقة"], reposts: 41, liked: false, reposted: false, type: "society"
    },
    {
        id: 9, accountId: 6, name: "تركي", username: "@turki_tech",
        content: "تحديث الجوال الأخير لخبط عندي كم إعداد. أنا الوحيد اللي صار يقرأ مميزات التحديث قبل يضغط موافق؟",
        likes: 54, comments: ["أنا أحدث وأتوكل على الله"], reposts: 8, liked: false, reposted: false, type: "technology"
    },
    {
        id: 10, accountId: 10, name: "خالد", username: "@khaled_sport",
        content: "النقاشات الكروية بعد المباراة أحيانًا أطول من المباراة نفسها. كل واحد عنده تحليل وكأنه مدرب الفريق.",
        likes: 176, comments: ["المحللين في التعليقات ما يقصرون"], reposts: 30, liked: false, reposted: false, type: "sports"
    },
    {
        id: 11, accountId: 12, name: "راكان", username: "@rakan_news",
        content: "انتشر خبر اليوم بشكل كبير، لكن لما بحثت عنه ما لقيت مصدر رسمي يؤكده. لا تستعجلون بالنشر.",
        likes: 115, comments: ["مهم نتحقق قبل ننشر"], reposts: 38, liked: false, reposted: false, type: "news"
    },
    {
        id: 12, accountId: 9, name: "جود", username: "@joud_reads",
        content: "هل فعلًا لازم يكون عندنا رأي في كل موضوع؟ عادي أحيانًا أقول ما أعرف وما عندي معلومات كافية.",
        likes: 289, comments: ["من أفضل الأشياء اللي ممكن الواحد يقولها"], reposts: 76, liked: false, reposted: false, type: "society"
    },
    {
        id: 13, accountId: 3, name: "نورة", username: "@noura_notes",
        content: "أكثر شيء يضايقني بالمذاكرة إني أرتب مكتبي وأجهز كل شيء وبعدين يخلص وقتي وأنا للحين ما بدأت.",
        likes: 97, comments: ["الترتيب صار إنجاز بحد ذاته"], reposts: 19, liked: false, reposted: false, type: "society"
    },
    {
        id: 14, accountId: 4, name: "عبدالله", username: "@abdullah_now",
        content: "موضوع ارتفاع الأسعار صار يهم كل بيت. وش أكثر شيء لاحظتوا إن سعره تغير بالفترة الأخيرة؟",
        likes: 355, comments: ["المطاعم", "المقاضي صارت تحتاج ميزانية لحالها"], reposts: 104, liked: false, reposted: false, type: "society"
    },
    {
        id: 15, accountId: 1, name: "سارة", username: "@sarah_daily",
        content: "فيه أحد غيري يفتح الجوال عشان يشوف الساعة وبعدها بنص ساعة يتذكر إنه كان يبي يعرف الوقت؟",
        likes: 420, comments: ["هذا أنا يوميًا", "الجوال يسحب الوقت سحب"], reposts: 83, liked: false, reposted: false, type: "society"
    },
    {
        id: 16, accountId: 2, name: "فهد", username: "@fahad_view",
        content: "مو لازم تتفق مع رأي شخص عشان تحترمه. الاختلاف ما يعني إن الحوار لازم يتحول لهجوم.",
        likes: 188, comments: ["ليت الكل يستوعب هالنقطة"], reposts: 52, liked: false, reposted: false, type: "society"
    },
    {
        id: 17, accountId: 11, name: "مي", username: "@mai_cafe",
        content: "وش أفضل مكان هادي تقدرون تجلسون فيه وتشتغلون أو تذاكرون؟ طفشت من الإزعاج.",
        likes: 63, comments: ["المكتبات العامة خيار ممتاز"], reposts: 9, liked: false, reposted: false, type: "society"
    },
    {
        id: 18, accountId: 8, name: "محمد", username: "@mohammed_says",
        content: "أشوف إن بعض الناس تقيس نجاحها بعدد المتابعين والمشاهدات. هل صارت الأرقام أهم من جودة اللي نقدمه؟",
        likes: 147, comments: ["الأرقام مو كل شيء", "بس الانتشار له أهمية بعد"], reposts: 29, liked: false, reposted: false, type: "society"
    },
    {
        id: 19, accountId: 6, name: "تركي", username: "@turki_tech",
        content: "جربت أترك إشعارات التطبيقات غير المهمة يوم كامل. اكتشفت إني ما كنت محتاج أعرف كل شيء يصير في كل لحظة.",
        likes: 121, comments: ["راحة نفسية فعلًا"], reposts: 26, liked: false, reposted: false, type: "technology"
    },
    {
        id: 20, accountId: 12, name: "راكان", username: "@rakan_news",
        content: "مو كل مقطع منتشر يمثل الواقع كامل. أحيانًا نشوف جزء من موقف ونبني عليه حكمنا قبل ما نعرف التفاصيل.",
        likes: 267, comments: ["خصوصًا المقاطع اللي بدون سياق"], reposts: 71, liked: false, reposted: false, type: "news"
    }
];

const followedAccounts = new Set();

const interactions = {
    society: 0,
    technology: 0,
    news: 0,
    science: 0,
    sports: 0
};

let userPosts = [];

function renderAccounts() {
    const container = document.getElementById("accounts");
    if (!container) return;

    container.innerHTML = "";

    accounts.forEach(account => {
        const card = document.createElement("article");

        const name = document.createElement("h3");
        name.textContent = account.name;

        const username = document.createElement("p");
        username.textContent = account.username;

        const bio = document.createElement("p");
        bio.textContent = account.bio;

        const followers = document.createElement("p");
        followers.textContent = `المتابعون: ${account.followers}`;

        const followButton = document.createElement("button");
        followButton.textContent = followedAccounts.has(account.id)
            ? "إلغاء المتابعة"
            : "متابعة";

        followButton.addEventListener("click", () => {
            if (followedAccounts.has(account.id)) {
                followedAccounts.delete(account.id);
            } else {
                followedAccounts.add(account.id);
            }

            renderAccounts();
            renderProfile();
        });

        card.append(name, username, bio, followers, followButton);
        container.appendChild(card);
    });
}

function renderPosts() {
    const container = document.getElementById("posts");
    if (!container) return;

    container.innerHTML = "";

    const allPosts = [...userPosts, ...posts];

    allPosts.forEach(post => {
        const card = document.createElement("article");

        const name = document.createElement("h3");
        name.textContent = post.name;

        const username = document.createElement("p");
        username.textContent = post.username;

        const content = document.createElement("p");
        content.textContent = post.content;

        const actions = document.createElement("div");

        const likeButton = document.createElement("button");
        likeButton.textContent = `${post.liked ? "❤️" : "🤍"} ${post.likes}`;

        likeButton.addEventListener("click", () => {
            post.liked = !post.liked;
            post.likes += post.liked ? 1 : -1;

            if (interactions[post.type] !== undefined) {
                interactions[post.type] += post.liked ? 1 : -1;
            }

            renderPosts();
        });

        const commentButton = document.createElement("button");
        commentButton.textContent = `💬 ${post.comments.length}`;

        const repostButton = document.createElement("button");
        repostButton.textContent = `🔁 ${post.reposts}`;

        repostButton.addEventListener("click", () => {
            post.reposted = !post.reposted;
            post.reposts += post.reposted ? 1 : -1;
            renderPosts();
        });

        const shareButton = document.createElement("button");
        shareButton.textContent = "مشاركة";

        shareButton.addEventListener("click", async () => {
            const shareText = `${post.name}: ${post.content}`;

            try {
                if (navigator.share) {
                    await navigator.share({ text: shareText });
                } else if (navigator.clipboard) {
                    await navigator.clipboard.writeText(shareText);
                    alert("تم نسخ المنشور.");
                } else {
                    window.prompt("انسخ المنشور:", shareText);
                }
            } catch (error) {
                if (error.name !== "AbortError") {
                    window.prompt("انسخ المنشور:", shareText);
                }
            }
        });

        actions.append(likeButton, commentButton, repostButton, shareButton);

        const commentArea = document.createElement("div");

        const commentInput = document.createElement("input");
        commentInput.type = "text";
        commentInput.placeholder = "اكتب تعليقًا...";

        const sendComment = document.createElement("button");
        sendComment.textContent = "إرسال";

        sendComment.addEventListener("click", () => {
            const value = commentInput.value.trim();
            if (!value) return;

            post.comments.push(value);

            if (interactions[post.type] !== undefined) {
                interactions[post.type]++;
            }

            renderPosts();
        });

        commentArea.append(commentInput, sendComment);

        const commentsList = document.createElement("div");

        post.comments.forEach(comment => {
            const commentText = document.createElement("p");
            commentText.textContent = comment;
            commentsList.appendChild(commentText);
        });

        card.append(name, username, content, actions, commentArea, commentsList);
        container.appendChild(card);
    });
}

function publishPost() {
    const input = document.getElementById("post-input");
    if (!input) return;

    const content = input.value.trim();

    if (!content) {
        alert("اكتب محتوى المنشور أولًا.");
        return;
    }

    userPosts.unshift({
        id: Date.now(),
        name: "أنت",
        username: "@my_account",
        content,
        likes: 0,
        comments: [],
        reposts: 0,
        liked: false,
        reposted: false,
        type: "society"
    });

    input.value = "";
    renderPosts();
    renderProfile();
}

function renderProfile() {
    const container = document.getElementById("profile-content");
    if (!container) return;

    container.innerHTML = "";

    const heading = document.createElement("h3");
    heading.textContent = "ملفك الشخصي";

    const username = document.createElement("p");
    username.textContent = "@my_account";

    const following = document.createElement("p");
    following.textContent = `الحسابات التي تتابعها: ${followedAccounts.size}`;

    const totalPosts = document.createElement("p");
    totalPosts.textContent = `منشوراتك: ${userPosts.length}`;

    container.append(heading, username, following, totalPosts);

    userPosts.forEach(post => {
        const item = document.createElement("article");

        const content = document.createElement("p");
        content.textContent = post.content;

        const likes = document.createElement("p");
        likes.textContent = `الإعجابات: ${post.likes}`;

        item.append(content, likes);
        container.appendChild(item);
    });
}

function renderEchoChamber() {
    const container = document.getElementById("echo-result");
    if (!container) return;

    container.innerHTML = "";

    const labels = {
        society: "المجتمع والحياة اليومية",
        technology: "التقنية",
        news: "الأخبار",
        science: "العلوم",
        sports: "الرياضة"
    };

    const ranked = Object.entries(interactions)
        .sort((a, b) => b[1] - a[1]);

    const total = Object.values(interactions)
        .reduce((sum, value) => sum + value, 0);

    const heading = document.createElement("h3");
    heading.textContent = "تأثير تفاعلاتك";

    const description = document.createElement("p");
    description.textContent = total === 0
        ? "ما تفاعلت مع المنشورات للحين. جرّب الإعجاب أو التعليق ثم ارجع وشوف النتيجة."
        : `المجال الأكثر تفاعلًا عندك هو: ${labels[ranked[0][0]]}.`;

    const details = document.createElement("div");

    ranked.forEach(([key, value]) => {
        const line = document.createElement("p");
        line.textContent = `${labels[key]}: ${value} تفاعل`;
        details.appendChild(line);
    });

    const explanation = document.createElement("p");
    explanation.textContent = "هذه محاكاة تعليمية مبسطة توضح كيف يمكن للتفاعلات أن تؤثر في نوع المحتوى المقترح، وليست خوارزمية توصيات حقيقية.";

    container.append(heading, description, details, explanation);
}

const campaignData = [
    {
        text: "رسالة متكررة من عدة حسابات حول موضوع واحد.",
        time: "10:00"
    },
    {
        text: "منشور مشابه جدًا للرسالة السابقة.",
        time: "10:02"
    },
    {
        text: "رسالة متقاربة في الصياغة من حساب آخر.",
        time: "10:03"
    }
];

function renderCampaign() {
    const container = document.getElementById("campaign-posts");
    const result = document.getElementById("analysis-result");

    if (!container || !result) return;

    container.innerHTML = "";
    result.innerHTML = "";

    campaignData.forEach((post, index) => {
        const card = document.createElement("article");

        const heading = document.createElement("h3");
        heading.textContent = `المنشور ${index + 1}`;

        const content = document.createElement("p");
        content.textContent = post.text;

        const time = document.createElement("p");
        time.textContent = `وقت النشر: ${post.time}`;

        card.append(heading, content, time);
        container.appendChild(card);
    });

    const analyzeButton = document.createElement("button");
    analyzeButton.textContent = "تحليل المؤشرات";

    analyzeButton.addEventListener("click", () => {
        result.textContent = "توجد مؤشرات تستحق الفحص، مثل تشابه الصياغة وتقارب أوقات النشر. لكن هذه المؤشرات لا تثبت وحدها وجود تنسيق بين الحسابات، ونحتاج إلى أدلة ومعلومات إضافية.";
    });

    container.appendChild(analyzeButton);
}

const quizQuestions = [
    {
        question: "وصلتك معلومة مثيرة من حساب مجهول، ماذا تفعل؟",
        options: ["أشاركها فورًا", "أتحقق من المصدر", "أصدقها بسبب كثرة التعليقات"],
        answer: 1,
        explanation: "التحقق من المصدر خطوة أساسية قبل تصديق المعلومة أو نشرها."
    },
    {
        question: "ظهرت لك آراء متشابهة باستمرار، ما التصرف الأفضل؟",
        options: ["أبحث عن وجهات نظر مختلفة", "أفترض أن الجميع متفقون", "أتجاهل كل المصادر الأخرى"],
        answer: 0,
        explanation: "البحث عن وجهات نظر متنوعة يساعد على تجنب فقاعة الصدى."
    },
    {
        question: "هل تشابه المنشورات وحده يثبت وجود حملة منسقة؟",
        options: ["نعم دائمًا", "لا، نحتاج مؤشرات وأدلة إضافية", "نعم إذا كانت المنشورات كثيرة"],
        answer: 1,
        explanation: "التشابه مؤشر يستحق الفحص، لكنه ليس دليلًا قاطعًا بمفرده."
    },
    {
        question: "ما التصرف الأفضل عند رؤية عنوان مثير للجدل؟",
        options: ["أقرأ العنوان فقط", "أتحقق من الخبر ومصادر أخرى", "أعيد نشره دون قراءة"],
        answer: 1,
        explanation: "قراءة المحتوى والتحقق من مصادر مستقلة يساعدان على تكوين رأي واعٍ."
    }
];

let currentQuestion = 0;
let quizScore = 0;
let quizAnswered = false;

function renderQuiz() {
    const container = document.getElementById("quiz-questions");
    const result = document.getElementById("quiz-result");

    if (!container || !result) return;

    container.innerHTML = "";
    result.innerHTML = "";

    if (currentQuestion >= quizQuestions.length) {
        const heading = document.createElement("h3");
        heading.textContent = "انتهى الاختبار!";

        const score = document.createElement("p");
        score.textContent = `نتيجتك: ${quizScore} من ${quizQuestions.length}`;

        const feedback = document.createElement("p");
        feedback.textContent = quizScore === quizQuestions.length
            ? "ممتاز! لديك وعي رقمي مميز."
            : "أحسنت المشاركة! راجع التفسيرات لتتعلم أكثر.";

        const restartButton = document.createElement("button");
        restartButton.textContent = "إعادة الاختبار";

        restartButton.addEventListener("click", () => {
            currentQuestion = 0;
            quizScore = 0;
            quizAnswered = false;
            renderQuiz();
        });

        container.append(heading, score, feedback, restartButton);
        return;
    }

    quizAnswered = false;

    const item = quizQuestions[currentQuestion];

    const heading = document.createElement("h3");
    heading.textContent = `السؤال ${currentQuestion + 1} من ${quizQuestions.length}`;

    const question = document.createElement("p");
    question.textContent = item.question;

    container.append(heading, question);

    const choiceButtons = [];

    item.options.forEach((option, index) => {
        const button = document.createElement("button");
        button.textContent = option;
        button.style.display = "block";
        button.style.margin = "12px 0";
        button.style.width = "100%";

        button.addEventListener("click", () => {
            if (quizAnswered) return;

            quizAnswered = true;

            const correct = index === item.answer;

            if (correct) quizScore++;

            choiceButtons.forEach(choice => {
                choice.disabled = true;
            });

            const feedback = document.createElement("p");
            feedback.textContent = correct
                ? `إجابة صحيحة! ${item.explanation}`
                : `إجابة غير صحيحة. ${item.explanation}`;

            const nextButton = document.createElement("button");
            nextButton.textContent = currentQuestion === quizQuestions.length - 1
                ? "عرض النتيجة"
                : "السؤال التالي";

            nextButton.addEventListener("click", () => {
                currentQuestion++;
                renderQuiz();
            });

            container.append(feedback, nextButton);
        });

        choiceButtons.push(button);
        container.appendChild(button);
    });
}

document.getElementById("start-btn")?.addEventListener("click", () => {
    showScreen("platform-screen");
});

document.getElementById("home-btn")?.addEventListener("click", () => {
    showScreen("home-screen");
});

document.getElementById("profile-btn")?.addEventListener("click", () => {
    renderProfile();
    showScreen("profile-screen");
});

document.getElementById("accounts-btn")?.addEventListener("click", () => {
    const suggestions = document.querySelector(".suggestions");

    if (suggestions) {
        suggestions.scrollIntoView({ behavior: "smooth", block: "start" });
    }
});

document.getElementById("echo-btn")?.addEventListener("click", () => {
    renderEchoChamber();
    showScreen("echo-screen");
});

document.getElementById("campaign-btn")?.addEventListener("click", () => {
    renderCampaign();
    showScreen("campaign-screen");
});

document.getElementById("quiz-btn")?.addEventListener("click", () => {
    currentQuestion = 0;
    quizScore = 0;
    renderQuiz();
    showScreen("quiz-screen");
});

document.getElementById("publish-btn")?.addEventListener("click", publishPost);

document.querySelectorAll(".back-btn").forEach(button => {
    button.addEventListener("click", () => {
        showScreen("platform-screen");
    });
});

renderAccounts();
renderPosts();
renderProfile();

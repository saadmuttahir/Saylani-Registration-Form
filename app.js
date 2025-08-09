// SUPABASE LINKS //

const supabaseUrl = 'https://czvxifybjrpzkxqmkrzt.supabase.co'
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImN6dnhpZnlianJwemt4cW1rcnp0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ1OTE4MTUsImV4cCI6MjA3MDE2NzgxNX0.n-ltlzVlsr6GeBAeNc6g1_qr3PnBwntXZpCsORQ1uN0"
const supabase = window.supabase.createClient(supabaseUrl, supabaseKey)


// GETTING ITEMS //
let form = document.getElementById("form");
let userCountry = document.getElementById('country-dropdown');
let userCity = document.getElementById('city-dropdown');
let userCourse = document.getElementById('course-dropdown');
let userProficiency = document.getElementById('proficiency-dropdown');
let userName = document.getElementById('inp-name');
let userFather = document.getElementById('inp-father');
let userEmail = document.getElementById('inp-email');
let userPhone = document.getElementById('inp-phone');
let userCnic = document.getElementById('inp-cnic');
let userGender = document.getElementById('gender-dropdown');
let userBirthday = document.getElementById('date-birth');
let userQualification = document.getElementById('qualification-dropdown');
let userLaptop = document.getElementById('laptop-dropdown');
let userPicture = document.getElementById('picture');
let userVerification = document.getElementById('checkbox');

document.getElementById(`register-btn`).addEventListener(`click`, async (e) => {
    e.preventDefault();

    // Validation check
    if (
        !userCountry.value.trim() ||
        !userCity.value.trim() ||
        !userCourse.value.trim() ||
        !userProficiency.value.trim() ||
        !userName.value.trim() ||
        !userFather.value.trim() ||
        !userEmail.value.trim() ||
        !userPhone.value.trim() ||
        !userCnic.value.trim() ||
        !userGender.value.trim() ||
        !userBirthday.value.trim() ||
        !userQualification.value.trim() ||
        !userLaptop.value.trim() ||
        !userPicture.files.length
    ) {
        alert("Please fill all the fields and select an image before submitting.");
        return;
    }

    // IMAGE UPLOAD TO BUCKET
    const file = userPicture.files[0];
    const fileName = `${Date.now()}_${file.name}`; 

    const { data: imageData, error: imageError } = await supabase
        .storage
        .from('registration') 
        .upload(fileName, file, {
            cacheControl: '3600',
            upsert: false 
        });

    if (imageError) {
        console.log("Image upload error:", imageError);
        alert("Image upload failed.");
        return;
    }

    // GET PUBLIC URL
    const { data: publicUrlData } = supabase
        .storage
        .from('registration')
        .getPublicUrl(fileName);

    const imageUrl = publicUrlData.publicUrl;

    // Insert into Supabase
    const { data, error } = await supabase
        .from('saylani_registration')
        .insert([{
            country: userCountry.value,
            city: userCity.value,
            course: userCourse.value,
            proficiency: userProficiency.value,
            name: userName.value,
            father: userFather.value,
            email: userEmail.value,
            phone: userPhone.value,
            cnic: userCnic.value,
            gender: userGender.value,
            birthday: userBirthday.value,
            qualification: userQualification.value,
            laptop: userLaptop.value,
            picture_url: imageUrl // store image link
        }]);


    

    if (error) {
        console.log(`not done`, error);
    } else {
        console.log(`done`, data);
    }




    window.location.href=`cards.html`;
});

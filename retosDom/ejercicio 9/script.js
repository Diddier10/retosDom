const nameInput = document.getElementById ('name-input');
const professionInput = document.getElementById ('profession-input');
const photoInput = document.getElementById ('photo-input');
const profileName = document.getElementById ('profile-name');
const profileProfession = document.getElementById ('profile-profession');
const profileImage = document.getElementById ('profile-image');

nameInput.addEventListener('input', function(){
    const name = nameInput.value.trim();
    if (name ===''){
        profileName.textContent = 'Tu nombre';
    }else{
        profileName.textContent = name;
    }
});

professionInput.addEventListener('input', function(){
    const profession = professionInput.value.trim();
    if (profession ===''){
        profileProfession.textContent = 'Tu profesion';
    }else{
        profileProfession.textContent = profession;
    }
});

photoInput.addEventListener('input', function(){
    const photoURL = photoInput.value.trim();
    if(photoURL===''){
        profileImage.src = photoURL;
    }else{
        profileImage.src = 'https://i.pravatar.cc/300?img=12';
    }
});



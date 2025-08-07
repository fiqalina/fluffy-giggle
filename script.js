
const buttons = document.querySelectorAll('.check-btn');
const modal = document.getElementById('modal');
const noteContent = document.getElementById('noteContent');
const giftName = document.getElementById('giftName');
const passwordInput = document.getElementById('passwordInput');
const submitPassword = document.getElementById('submitPassword');
const closeBtns = document.querySelectorAll('.close');
const wishingBtn = document.getElementById('wishingBtn');
const wishingModal = document.getElementById('wishingModal');

let unlockedCount = 0;

buttons.forEach(button => {
    button.addEventListener('click', () => {
        modal.classList.remove('hidden');
        giftName.textContent = button.dataset.gift;
        passwordInput.value = '';
        noteContent.classList.add('hidden');
        noteContent.textContent = button.dataset.note;
        submitPassword.dataset.correct = button.dataset.code;
        submitPassword.dataset.btn = button;
    });
});

submitPassword.addEventListener('click', () => {
    if (passwordInput.value === submitPassword.dataset.correct) {
        noteContent.classList.remove('hidden');
        submitPassword.disabled = true;
        submitPassword.dataset.btn.disabled = true;
        unlockedCount++;
        if (unlockedCount === 4) {
            wishingBtn.disabled = false;
        }
    } else {
        alert('Wrong password!');
    }
});

wishingBtn.addEventListener('click', () => {
    wishingModal.classList.remove('hidden');
});

closeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        modal.classList.add('hidden');
        wishingModal.classList.add('hidden');
    });
});

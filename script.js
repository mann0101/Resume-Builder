document.getElementById("resume-form").addEventListener("submit", function(e) {
    e.preventDefault();
    
    let name = document.querySelector("input[name='name']").value;
    if(name.length < 3){
        alert("Name must be at least 3 characters");
        return;
    }

    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());
    
    const edu_exam = formData.getAll('edu_exam[]');
    const edu_university = formData.getAll('edu_university[]');
    const edu_institute = formData.getAll('edu_institute[]');
    const edu_year = formData.getAll('edu_year[]');
    const edu_cpi = formData.getAll('edu_cpi[]');
    
    document.getElementById('res-name').innerText = data.name;
    
    let contactHtml = `${escapeHtml(data.email)} | ${escapeHtml(data.phone)}`;
    if(data.linkedin) {
        let liUrl = escapeHtml(data.linkedin);
        let liLabel = liUrl.replace(/\/$/, '').split('/').pop() || liUrl;
        contactHtml += ` | <a href="${liUrl}" target="_blank"><i class="fab fa-linkedin"></i> ${liLabel}</a>`;
    }
    if(data.github) {
        let ghUrl = escapeHtml(data.github);
        let ghLabel = ghUrl.replace(/\/$/, '').split('/').pop() || ghUrl;
        contactHtml += ` | <a href="${ghUrl}" target="_blank"><i class="fab fa-github"></i> ${ghLabel}</a>`;
    }
    document.getElementById('res-contact').innerHTML = contactHtml;

    let eduHtml = '';
    for(let i=0; i<edu_exam.length; i++) {
        if(edu_exam[i].trim() !== '') {
            eduHtml += `<tr>
                <td>${escapeHtml(edu_exam[i])}</td>
                <td>${escapeHtml(edu_university[i])}</td>
                <td>${escapeHtml(edu_institute[i])}</td>
                <td>${escapeHtml(edu_year[i])}</td>
                <td>${escapeHtml(edu_cpi[i])}</td>
            </tr>`;
        }
    }
    document.getElementById('res-edu-body').innerHTML = eduHtml;
    document.getElementById('res-edu-sec').style.display = eduHtml ? 'block' : 'none';

    const projects = data.projects.split('\n').filter(p=>p.trim());
    if(projects.length) {
        document.getElementById('res-projects').innerHTML = projects.map(p=>`<li>${escapeHtml(p)}</li>`).join('');
        document.getElementById('res-proj-sec').style.display = 'block';
    } else {
        document.getElementById('res-proj-sec').style.display = 'none';
    }
    
    const techSkills = data.technical_skills.split(',').filter(s=>s.trim());
    if(techSkills.length) {
        document.getElementById('res-tech-sec').style.display = 'block';
        document.getElementById('res-tech').innerHTML = techSkills.map(s=>`<li>${escapeHtml(s.trim())}</li>`).join('');
    } else {
        document.getElementById('res-tech-sec').style.display = 'none';
    }

    const softSkills = data.soft_skills.split(',').filter(s=>s.trim());
    if(softSkills.length) {
        document.getElementById('res-soft-sec').style.display = 'block';
        document.getElementById('res-soft').innerHTML = softSkills.map(s=>`<li>${escapeHtml(s.trim())}</li>`).join('');
    } else {
        document.getElementById('res-soft-sec').style.display = 'none';
    }

    if(data.experience.trim()) {
        document.getElementById('res-experience').innerHTML = escapeHtml(data.experience).replace(/\n/g, '<br>');
        document.getElementById('res-exp-sec').style.display = 'block';
    } else {
        document.getElementById('res-exp-sec').style.display = 'none';
    }

    const achievements = data.achievements.split('\n').filter(a=>a.trim());
    if(achievements.length) {
        document.getElementById('res-achievements').innerHTML = achievements.map(a=>`<li>${escapeHtml(a)}</li>`).join('');
        document.getElementById('res-ach-sec').style.display = 'block';
    } else {
        document.getElementById('res-ach-sec').style.display = 'none';
    }

    const interests = data.interests.split('\n').filter(i=>i.trim());
    if(interests.length) {
        document.getElementById('res-interests').innerHTML = interests.map(i=>`<li>${escapeHtml(i.trim())}</li>`).join('');
        document.getElementById('res-int-sec').style.display = 'block';
    } else {
        document.getElementById('res-int-sec').style.display = 'none';
    }

    const hobbies = data.hobbies.split(',').filter(h=>h.trim());
    if(hobbies.length) {
        document.getElementById('res-hobbies-sec').style.display = 'block';
        document.getElementById('res-hobbies').innerHTML = hobbies.map(h=>`<li>${escapeHtml(h.trim())}</li>`).join('');
    } else {
        document.getElementById('res-hobbies-sec').style.display = 'none';
    }

    document.getElementById('form-container').style.display = 'none';
    document.getElementById('resume-container').style.display = 'block';
});

function escapeHtml(unsafe) {
    return (unsafe || '').toString()
         .replace(/&/g, "&amp;")
         .replace(/</g, "&lt;")
         .replace(/>/g, "&gt;")
         .replace(/"/g, "&quot;")
         .replace(/'/g, "&#039;");
}

function downloadPDF() {
    const element = document.getElementById("resume");
    const opt = {
        margin: 0.5,
        filename: 'resume.pdf',
        image: { type: 'jpeg', quality: 1 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
    };
    html2pdf().from(element).set(opt).save();
}

function editResume() {
    document.getElementById('resume-container').style.display = 'none';
    document.getElementById('form-container').style.display = 'block';
}
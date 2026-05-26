const container = document.getElementById("courses-container");

fetch("data/cursos.json")

.then(response => response.json())

.then(data => {

data.forEach(course => {

const card = document.createElement("div");

card.classList.add("course-card");

card.innerHTML = `

<div class="course-header">

<h2>${course.titulo}</h2>

<span>${course.fecha}</span>

</div>

<div class="course-preview">

<p>${course.descripcion}</p>

</div>

<div class="course-details">

<img src="${course.imagen}" alt="Diploma">

<div class="course-info">

<p><strong>Institución:</strong> ${course.institucion}</p>

<p><strong>Duración:</strong> ${course.horas}</p>

<p><strong>Tecnologías:</strong>
${course.tecnologias.join(", ")}
</p>

<div class="course-buttons">

<a href="${course.pdf}" target="_blank">
Ver Certificado
</a>

<a href="${course.pdf}" download>
Descargar Diploma
</a>

</div>

</div>

</div>

`;

card.addEventListener("click",()=>{

card.classList.toggle("active");

});

container.appendChild(card);

});

});
FROM nginx:alpine



COPY . /usr/share/nginx/html




EXPOSE 80

# Iniciar nginx
CMD ["nginx", "-g", "daemon off;"]
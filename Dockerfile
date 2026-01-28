# Menggunakan image dasar Node.js
FROM node:16-alpine

# Direktori kerja di dalam container
WORKDIR /usr/src/app

# Menyalin package.json dan package-lock.json ke container
COPY package*.json ./

# Menginstall dependensi
RUN npm install

# Menyalin seluruh kode sumber ke dalam container
COPY . .

# Menyusun aplikasi TypeScript (menggunakan npm run build)
RUN npm run build

# Mengekspos port yang digunakan aplikasi
EXPOSE 8000

# Menjalankan aplikasi
CMD ["npm", "start"]

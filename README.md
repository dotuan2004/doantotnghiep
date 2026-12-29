# LaptopStore - Huong dan cai dat va chay he thong

Tai lieu nay huong dan chay toan bo he thong gom:

- Frontend: ReactJS
- Backend: Spring Boot
- Cac dich vu phu tro: MySQL, Redis

## 1. Cau truc thu muc

- Frontend: `FE_Laptop-master/FE_Laptop-master`
- Backend: `LaptopStore/LaptopStore`

## 2. Yeu cau moi truong

Can cai dat san:

- Node.js 18+ va npm
- Java JDK 17
- Maven 3.9+ (hoac dung Maven Wrapper `mvnw` trong du an)
- MySQL 8+
- Redis 6+

Khuyen nghi kiem tra nhanh phien ban:

```bash
node -v
npm -v
java -version
mvn -v
```

## 3. Cau hinh Backend

Tat ca cau hinh chinh dang nam trong file:

- `LaptopStore/LaptopStore/src/main/resources/application.properties`

### 3.1 Cau hinh MySQL

Gia tri hien tai:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/laptop_store?allowPublicKeyRetrieval=true&useSSL=false
spring.datasource.username=root
spring.datasource.password=123456
```

Tao database truoc khi chay:

```sql
CREATE DATABASE laptop_store CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

Neu may ban dung user/password khac, hay sua lai file `application.properties` cho phu hop.

### 3.2 Cau hinh Redis

Gia tri mac dinh:

```properties
spring.data.redis.host=localhost
spring.data.redis.port=6379
```

Neu chua co Redis local, co the chay nhanh bang Docker:

```bash
docker run -d --name laptopstore-redis -p 6379:6379 redis:7
```

### 3.3 Cau hinh Mail, JWT, Cloudinary

Du an dang co san thong so trong `application.properties`:

- `spring.mail.*`
- `jwt.signerKey`
- `cloudinary.*`

Khuyen nghi:

- Doi thong tin nay sang tai khoan rieng cua ban truoc khi deploy.
- Khong commit thong tin nhay cam len repo cong khai.

### 3.4 Port Backend

Backend chay mac dinh o cong:

```properties
server.port=8081
```

## 4. Chay Backend (Spring Boot)

Mo terminal tai thu muc:

```bash
cd LaptopStore/LaptopStore
```

Chay ung dung:

```bash
./mvnw spring-boot:run
```

Tren Windows neu can:

```bash
mvnw.cmd spring-boot:run
```

Backend se san sang tai:

- `http://localhost:8081`
- Swagger UI (neu bat): `http://localhost:8081/swagger-ui/index.html`

## 5. Chay Frontend (React)

Mo terminal moi tai thu muc:

```bash
cd FE_Laptop-master/FE_Laptop-master
```

Cai dependencies:

```bash
npm install
```

Chay frontend:

```bash
npm start
```

Frontend se chay tai:

- `http://localhost:3000`

Luu y: Frontend dang goi API ve `http://localhost:8081` (khai bao tai `src/Utils/Setting/Config.jsx`).

## 6. Thu tu khoi dong de on dinh

1. Khoi dong MySQL.
2. Khoi dong Redis.
3. Chay Backend (Spring Boot).
4. Chay Frontend (React).

## 7. Chuc nang goi dich vu goi y san pham

Trong backend co goi toi service goi y qua URL:

- `http://localhost:5000/api/recommendations?user_id=...`

Neu service nay khong chay, cac chuc nang lien quan den goi y san pham co the loi. Neu ban khong dung tinh nang nay, co the tam bo qua.

## 8. Mot so loi thuong gap

### Loi ket noi MySQL

- Kiem tra MySQL da bat chua.
- Kiem tra dung database `laptop_store` chua.
- Kiem tra username/password trong `application.properties`.

### Loi CORS tren frontend

- Dam bao frontend chay o `http://localhost:3000`.
- Dam bao backend chay o `http://localhost:8081`.

### Loi port da duoc su dung

- Doi port cua service dang trung.
- Hoac dung lenh de tat process dang chiem port truoc khi chay lai.

## 9. Build ban production

### Frontend

```bash
cd FE_Laptop-master/FE_Laptop-master
npm run build
```

### Backend

```bash
cd LaptopStore/LaptopStore
./mvnw clean package
```

File jar sau khi build nam o thu muc `target/`.

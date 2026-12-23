CREATE DATABASE  IF NOT EXISTS `sunbeam_db` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;
USE `sunbeam_db`;
-- MySQL dump 10.13  Distrib 8.0.43, for Win64 (x86_64)
--
-- Host: 127.0.0.1    Database: sunbeam_db
-- ------------------------------------------------------
-- Server version	8.0.43

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `email` VARCHAR(30) DEFAULT NULL,
  `password` VARCHAR(200) DEFAULT NULL,
  `role` ENUM('admin','student') DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `fk1` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` (`email`, `password`, `role`) VALUES('s1','12389','student'),('s2','12389','student'),('s3','12389','student'),('s5','daa26812052acbb2fe3a020c2402a4d625fd377202f3e6ceccf7d98de1738a4d','student'),('rahul@gmail.com','af4a400a2ceb7963a424d9cf3779175c8d258facf8a31ee8bc1949dc060e10e6','student'),('uday@gmail.com','$2b$10$2Zq6iYvQsKSDu6wfIDbxKO1wIA8LikVGhhJwHu7ezgcygxOX.Mkhq','admin'),('uday123@gmail.com','7b5515975e1b8d8d5def96cd0d00c065c94761541fcc0db64cc99df716fac127','admin'),('ganesh@gmail.com','1234','student'),('kunalpatil@gmail.com','6a968b97f0eee47e377f89bb9679cfffdef20d7f4a226f5bb328710926f6ebc0','student'),('samarth@gmail.com','6c43993dc2a74842f9f6f2a3ec5890467bba32b28c536d8310bc8049d5ef6524','student'),('sujalpol@gmail.com','3ee6232c3d4ea5cdf846bc1a8397c9ab79d1999c308b3922f5dc97dde53104d1','student'),('rajupatil@gmail.com','489f3692b9eef815408f32d6f1856383a7f2003cd693e886b14a307110adb095','student'),('sumitnarayan@gmail.com','3caeb1fe9939783e2a8f3649df883ff935b2e4bfa66cd08bc258e169f686d692','student'),('pritamkumar@gmail.com','aed7e180c68c70be9d02dcd8ddb5923abbf244ea4e4e6bbfddf5c9e2dd6dc83a','student'),('ram@gmail.com','a631f4488a457da27b4a64dc8f2d85085b50ff568be99125cf6f8f45c759878e','student'),('rohit@gmail.com','4320472dca0d474b698d34e00ea152eae7c4fe91290b6745c78ed67b4b0551b4','student'),('rohan@gmail.com','03ac674216f3e15c761ee1a5e255f067953623c8b388b4459e13f978d7c846f4','student'),('sagar@gmail.com','04515dfe740467969ab55b45d18ed2f73097a3928a61911a46952fece2476990','student'),('s1','12389','student'),('s2','12389','student'),('s3','12389','student'),('uday1234@gmail.com','uday1234','admin'),('s1','12389','student'),('s2','12389','student'),('s3','12389','student'),('uday1234@gmail.com','5d3b0c38bc929c1e0d190558043f9aea807839e82144b1c1b136c2491ac82570','admin'),('ravi@gmail.com','722d0764e34a37df54c5263f16bcb803d92243f2a2160503e7e387f83c22d045','student');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-10-22 18:42:46

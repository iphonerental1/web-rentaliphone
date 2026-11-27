---
sidebar_position: 2
title: Panduan Monorepo & Deployment
slug: /deployment
---

# Panduan Monorepo & Deployment — Web Rental iPhone

Dokumen ini menjelaskan struktur *monorepo*, pengaturan *environment*, cara menjalankan aplikasi secara lokal, serta alur *deployment* untuk proyek **Web Rental iPhone**.

## 1. Struktur Monorepo

Proyek diatur dalam struktur *monorepo* agar kode aplikasi, layanan pendukung, dan dokumentasi terkelola dalam satu repositori:

```text
<root-monorepo>/
├── apps/              # Aplikasi utama (misalnya frontend / web rental & backend API)
├── packages/          # Shared config, utilitas, atau tipe data bersama (jika ada)
├── docs/              # Dokumentasi teknis Docusaurus (web-rentaliphone)
├── docker-compose.yml # Orkestrasi layanan lokal / container
├── .env.example       # Contoh variabel lingkungan (tanpa nilai rahasia)
└── README.md
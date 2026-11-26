--
-- PostgreSQL database dump
--

\restrict xVGCkkqlVAzapu6jBvq9vFF50abYlbzZqkGlyII8laWhXdhP7yhQf7XnVTrfhG8

-- Dumped from database version 18.6
-- Dumped by pg_dump version 18.6

-- Started on 2026-11-26 22:25:01

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- TOC entry 855 (class 1247 OID 18979)
-- Name: BookingStatus; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."BookingStatus" AS ENUM (
    'PENDING_PAYMENT',
    'BOOKED',
    'ONGOING',
    'COMPLETED',
    'CANCELLED'
);


ALTER TYPE public."BookingStatus" OWNER TO postgres;

--
-- TOC entry 858 (class 1247 OID 18990)
-- Name: UnitStatus; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public."UnitStatus" AS ENUM (
    'AVAILABLE',
    'RENTED',
    'MAINTENANCE'
);


ALTER TYPE public."UnitStatus" OWNER TO postgres;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- TOC entry 219 (class 1259 OID 18997)
-- Name: admins; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.admins (
    id text NOT NULL,
    username text NOT NULL,
    email text NOT NULL,
    password text NOT NULL,
    name text NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public.admins OWNER TO postgres;

--
-- TOC entry 220 (class 1259 OID 19010)
-- Name: bookings; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.bookings (
    id text NOT NULL,
    "bookingCode" text NOT NULL,
    "unitId" text NOT NULL,
    "customerName" text NOT NULL,
    "customerPhone" text NOT NULL,
    "customerIdentity" text NOT NULL,
    "customerAddress" text,
    "startDate" timestamp(3) without time zone NOT NULL,
    "endDate" timestamp(3) without time zone NOT NULL,
    "actualReturnDate" timestamp(3) without time zone,
    "totalDays" integer NOT NULL,
    "totalPrice" numeric(10,2) NOT NULL,
    "fineAmount" numeric(10,2) DEFAULT 0 NOT NULL,
    status public."BookingStatus" DEFAULT 'BOOKED'::public."BookingStatus" NOT NULL,
    "bankName" text,
    "paymentProofUrl" text,
    notes text,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public.bookings OWNER TO postgres;

--
-- TOC entry 221 (class 1259 OID 19032)
-- Name: iphone_models; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.iphone_models (
    id text NOT NULL,
    name text NOT NULL,
    slug text NOT NULL,
    series text NOT NULL,
    storage text NOT NULL,
    "pricePerDay" numeric(10,2) NOT NULL,
    description text,
    "imageUrl" text,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public.iphone_models OWNER TO postgres;

--
-- TOC entry 222 (class 1259 OID 19046)
-- Name: iphone_units; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.iphone_units (
    id text NOT NULL,
    "modelId" text NOT NULL,
    "unitCode" text NOT NULL,
    imei text NOT NULL,
    color text NOT NULL,
    "batteryHealth" integer NOT NULL,
    status public."UnitStatus" DEFAULT 'AVAILABLE'::public."UnitStatus" NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "updatedAt" timestamp(3) without time zone NOT NULL
);


ALTER TABLE public.iphone_units OWNER TO postgres;

--
-- TOC entry 5043 (class 0 OID 18997)
-- Dependencies: 219
-- Data for Name: admins; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.admins (id, username, email, password, name, "createdAt", "updatedAt") FROM stdin;
3033d12f-cf5f-4011-af76-be182a280509	admin	admin@rentaliphone.com	$2b$10$d0ij2qNHf0Ip3wjna6aNq.BZo.dYn18qtxZ7Y.RUIaQeiPvdBqA7m	Administrator Rental iPhone	2026-10-20 07:51:53.58	2026-10-21 03:34:00.835
\.


--
-- TOC entry 5044 (class 0 OID 19010)
-- Dependencies: 220
-- Data for Name: bookings; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.bookings (id, "bookingCode", "unitId", "customerName", "customerPhone", "customerIdentity", "customerAddress", "startDate", "endDate", "actualReturnDate", "totalDays", "totalPrice", "fineAmount", status, "bankName", "paymentProofUrl", notes, "createdAt", "updatedAt") FROM stdin;
99460998-0998-442c-b622-a7d836968219	INV-20261020-001	173dc5ee-1f65-40fd-bc72-07866430b400	Budi Santoso	081234567890	KTP - 3273192004880001	Jl. Merdeka No. 45, Bandung	2026-10-20 07:51:53.6	2026-10-22 07:51:53.6	\N	2	700000.00	0.00	ONGOING	BCA	https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=500&q=80	Penyewa untuk keperluan liburan akhir pekan. Kondisi mulus, kelengkapan kabel original.	2026-10-20 07:51:53.601	2026-10-20 07:51:53.601
6dbe6c73-2cbf-4110-bbf7-8829008bd4f0	INV-20261015-002	c9b9f86d-7649-479a-a335-36a7c668c3df	Siti Rahma	081987654321	SIM A - 987654321000	Jl. Dago Asri No. 12, Bandung	2026-10-15 07:51:53.603	2026-10-18 07:51:53.603	2026-10-18 07:51:53.603	3	840000.00	0.00	COMPLETED	Mandiri	https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=500&q=80	Kembali tepat waktu, baterai 97%, kondisi fisik prima.	2026-10-20 07:51:53.604	2026-10-20 07:51:53.604
b0b45d2e-9577-4dcf-aa3a-7ec034398515	INV-20261020-950	1bc1bccb-1c21-44fd-8f0d-bde6a05c9bd8	Ahmad Penguji	081299988877	KTP - 3201019908770001	Jl. Uji Coba No. 1, Jakarta	2026-10-21 08:00:06.969	2026-10-24 08:00:06.969	2026-10-20 08:00:06.996	3	1200000.00	50000.00	COMPLETED	BCA	\N	Pengembalian tepat waktu, denda pembersihan charger Rp 50.000.	2026-10-20 08:00:06.979	2026-10-20 08:00:06.998
a4f360be-2247-4ac3-9d0a-8f45e7565289	INV-20261020-382	c97a1f0a-f666-4749-bf68-5e42904320a2	Ahmad Penguji	081299988877	KTP - 3201019908770001	Jl. Uji Coba No. 1, Jakarta	2026-10-21 08:01:35.834	2026-10-24 08:01:35.834	2026-10-20 08:01:35.858	3	1200000.00	50000.00	COMPLETED	BCA	\N	Pengembalian tepat waktu, denda pembersihan charger Rp 50.000.	2026-10-20 08:01:35.842	2026-10-20 08:01:35.861
332aed3a-71a9-454e-8564-65de2c8b7cd9	INV-20261021-459	e778a049-dfa3-43b1-a0ab-388ebe86984f	Ahmad Penguji	081299988877	KTP - 3201019908770001	Jl. Uji Coba No. 1, Jakarta	2026-10-22 03:28:31.714	2026-10-25 03:28:31.714	2026-10-21 03:28:31.748	3	1200000.00	50000.00	COMPLETED	BCA	\N	Pengembalian tepat waktu, denda pembersihan charger Rp 50.000.	2026-10-21 03:28:31.725	2026-10-21 03:28:31.752
6f8da2c1-9dd0-45ad-a742-10db6812f1b5	INV-202610-001	94230735-9661-4dfe-bc0e-438a99a5a629	Dian Permata	081234567891	KTP - 3171015502940002	Apartemen Sudirman Park Tower A, Jakarta Pusat	2026-10-18 03:34:00.902	2026-10-20 03:34:00.902	2026-10-20 03:34:00.902	2	760000.00	0.00	COMPLETED	BCA Transfer	http://localhost:5000/uploads/payments/sample-proof-1.jpg	Sewa untuk acara konser musik. Unit kembali dalam kondisi mulus.	2026-10-21 03:34:00.904	2026-10-21 03:34:00.904
4c72448d-862b-4b03-b50c-58da9796d5b1	INV-202610-002	1c025436-1121-42ef-8eb0-4bf55d6fad59	Reza Pratama	081399887766	SIM A - 987654321012	Jl. Senopati No. 88, Kebayoran Baru, Jakarta Selatan	2026-10-20 03:34:00.902	2026-10-23 03:34:00.902	\N	3	1440000.00	0.00	ONGOING	Mandiri Virtual Account	http://localhost:5000/uploads/payments/sample-proof-2.jpg	Sewa untuk shooting dokumenter perjalanan ke Bali.	2026-10-21 03:34:00.912	2026-10-21 03:34:00.912
972bc9cd-3d82-4eee-9351-2077708b0ea0	INV-202610-003	64a9bb90-ed5f-4efa-9187-9411bedc8938	Siti Sarah	085712345678	KTP - 3275016503980005	Grand Galaxy City Blok EB No. 12, Bekasi	2026-10-21 03:34:00.902	2026-10-23 03:34:00.902	\N	2	560000.00	0.00	BOOKED	BRI Transfer	http://localhost:5000/uploads/payments/sample-proof-3.jpg	Sewa unit untuk wisuda universitas.	2026-10-21 03:34:00.917	2026-10-21 03:34:00.917
\.


--
-- TOC entry 5045 (class 0 OID 19032)
-- Dependencies: 221
-- Data for Name: iphone_models; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.iphone_models (id, name, slug, series, storage, "pricePerDay", description, "imageUrl", "createdAt", "updatedAt") FROM stdin;
684539dc-265b-44bd-acab-1e2cd2efaf09	iPhone 16 Pro Test	iphone-16-pro-test-1792483206947	iPhone 16 Series	256GB	400000.00	Model tes untuk pengujian otomatis	\N	2026-10-20 08:00:06.953	2026-10-20 08:00:06.953
254e8bc3-47e9-40ce-82c4-168ebadece57	iPhone 16 Pro Test	iphone-16-pro-test-1792483295814	iPhone 16 Series	256GB	400000.00	Model tes untuk pengujian otomatis	\N	2026-10-20 08:01:35.819	2026-10-20 08:01:35.819
a3c6b772-7bed-4093-8c2c-b7ae444975bd	iPhone 16 Pro Test	iphone-16-pro-test-1792553311686	iPhone 16 Series	256GB	400000.00	Model tes untuk pengujian otomatis	\N	2026-10-21 03:28:31.692	2026-10-21 03:28:31.692
86749a19-ad66-4cb7-97bd-6e7edd3714e9	iPhone 13	iphone-13-128gb	iPhone 13 Series	128GB	150000.00	Layar Super Retina XDR 6.1 inci, chip A15 Bionic, sistem kamera ganda 12MP.	http://localhost:5000/uploads/units/iphone-13.jpg	2026-10-20 07:51:53.59	2026-10-21 03:34:00.843
54923e99-8089-482f-b5e1-0444ca25cf39	iPhone 13 Pro	iphone-13-pro-128gb	iPhone 13 Series	128GB	200000.00	Layar ProMotion 120Hz 6.1 inci, bodi stainless steel, triple kamera telephoto.	http://localhost:5000/uploads/units/iphone-13-pro.jpg	2026-10-21 03:34:00.861	2026-10-21 03:34:00.861
ee992925-a4b5-4b67-a325-f0a4c919ec48	iPhone 14	iphone-14-128gb	iPhone 14 Series	128GB	200000.00	Fitur keselamatan Crash Detection, Photonic Engine, daya tahan baterai seharian.	http://localhost:5000/uploads/units/iphone-14.jpg	2026-10-20 07:51:53.589	2026-10-21 03:34:00.864
36b3f458-e93f-4733-a9ed-bdd458bd71e0	iPhone 14 Pro	iphone-14-pro-128gb	iPhone 14 Series	128GB	280000.00	Dynamic Island inovatif, kamera utama 48MP, layar Always-On Display.	http://localhost:5000/uploads/units/iphone-14-pro.jpg	2026-10-20 07:51:53.588	2026-10-21 03:34:00.865
77374569-56ea-48bc-b402-b311d1a2f1c2	iPhone 14 Pro Max	iphone-14-pro-max-256gb	iPhone 14 Series	256GB	320000.00	Layar lapang 6.7 inci Super Retina XDR dengan ProMotion dan Dynamic Island.	http://localhost:5000/uploads/units/iphone-14-pro-max.jpg	2026-10-21 03:34:00.867	2026-10-21 03:34:00.867
d8616fd3-1d00-4333-b174-86447635bcfd	iPhone 15	iphone-15-128gb	iPhone 15 Series	128GB	250000.00	Port USB-C universal, Dynamic Island, kaca belakang berwarna infused, kamera 48MP.	http://localhost:5000/uploads/units/iphone-15.jpg	2026-10-20 07:51:53.587	2026-10-21 03:34:00.869
970b7f32-331f-4c9b-ba37-aa79e6e35699	iPhone 15 Pro	iphone-15-pro-128gb	iPhone 15 Series	128GB	350000.00	Desain titanium ringan kelas kedirgantaraan, tombol Tindakan (Action Button), chip A17 Pro.	http://localhost:5000/uploads/units/iphone-15-pro.jpg	2026-10-20 07:51:53.586	2026-10-21 03:34:00.87
a1f5483e-4859-45b4-8f5d-647be05e50da	iPhone 15 Pro Max	iphone-15-pro-max-256gb	iPhone 15 Series	256GB	380000.00	Zoom optik 5x telefoto terpanjang di iPhone, bodi titanium, layar 6.7 inci.	http://localhost:5000/uploads/units/iphone-15-pro-max.jpg	2026-10-20 07:51:53.584	2026-10-21 03:34:00.872
2c1dbd1a-dfa1-49b1-a28f-686c6c502aab	iPhone 16 Pro	iphone-16-pro-256gb	iPhone 16 Series	256GB	420000.00	Apple Intelligence siap pakai, tombol Camera Control, chip bertenaga A18 Pro.	http://localhost:5000/uploads/units/iphone-16-pro.jpg	2026-10-21 03:34:00.874	2026-10-21 03:34:00.874
5ac4e1ad-dab7-4d04-b902-3510541c319d	iPhone 16 Pro Max	iphone-16-pro-max-256gb	iPhone 16 Series	256GB	480000.00	Layar terbesar 6.9 inci dengan bezel tertipis, baterai terawet sepanjang sejarah iPhone.	http://localhost:5000/uploads/units/iphone-16-pro-max.jpg	2026-10-21 03:34:00.875	2026-10-21 03:34:00.875
\.


--
-- TOC entry 5046 (class 0 OID 19046)
-- Dependencies: 222
-- Data for Name: iphone_units; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.iphone_units (id, "modelId", "unitCode", imei, color, "batteryHealth", status, "createdAt", "updatedAt") FROM stdin;
eb0a6d57-0e68-452d-b7f4-e243fd48a83d	ee992925-a4b5-4b67-a325-f0a4c919ec48	IP14-001	358291048291008	Midnight	91	AVAILABLE	2026-10-20 07:51:53.599	2026-10-20 07:51:53.599
1bc1bccb-1c21-44fd-8f0d-bde6a05c9bd8	684539dc-265b-44bd-acab-1e2cd2efaf09	IP16P-TEST-675	351792483206956	Desert Titanium	100	AVAILABLE	2026-10-20 08:00:06.965	2026-10-20 08:00:06.997
c97a1f0a-f666-4749-bf68-5e42904320a2	254e8bc3-47e9-40ce-82c4-168ebadece57	IP16P-TEST-896	351792483295821	Desert Titanium	100	AVAILABLE	2026-10-20 08:01:35.829	2026-10-20 08:01:35.86
e778a049-dfa3-43b1-a0ab-388ebe86984f	a3c6b772-7bed-4093-8c2c-b7ae444975bd	IP16P-TEST-539	351792553311700	Desert Titanium	100	AVAILABLE	2026-10-21 03:28:31.708	2026-10-21 03:28:31.75
f1789c0d-3f18-492f-bc0b-33d37a63c7fe	86749a19-ad66-4cb7-97bd-6e7edd3714e9	IP13-001	358291048291009	Midnight	91	AVAILABLE	2026-10-20 07:51:53.6	2026-10-21 03:34:00.877
f931c4f3-9656-4b2e-9dbf-69f06fe13baf	86749a19-ad66-4cb7-97bd-6e7edd3714e9	IP13-002	359012345678902	Pink	89	AVAILABLE	2026-10-21 03:34:00.879	2026-10-21 03:34:00.879
4ec1e5f0-9cf8-4f85-985a-d0a9c7c928ee	36b3f458-e93f-4733-a9ed-bdd458bd71e0	IP14P-002	359012345678904	Space Black	92	AVAILABLE	2026-10-21 03:34:00.883	2026-10-21 03:34:00.883
60a949aa-1424-4553-aced-94b7df7dbdfd	77374569-56ea-48bc-b402-b311d1a2f1c2	IP14PM-001	359012345678905	Gold	95	AVAILABLE	2026-10-21 03:34:00.884	2026-10-21 03:34:00.884
a44c5e96-1243-4a25-a73f-9f207f34957d	d8616fd3-1d00-4333-b174-86447635bcfd	IP15-001	358291048291005	Pink	98	AVAILABLE	2026-10-20 07:51:53.596	2026-10-21 03:34:00.887
aa5d32ad-808c-471b-ad9d-441e04124851	d8616fd3-1d00-4333-b174-86447635bcfd	IP15-002	358291048291006	Black	97	AVAILABLE	2026-10-20 07:51:53.597	2026-10-21 03:34:00.888
c9b9f86d-7649-479a-a335-36a7c668c3df	970b7f32-331f-4c9b-ba37-aa79e6e35699	IP15P-001	358291048291003	Natural Titanium	96	AVAILABLE	2026-10-20 07:51:53.595	2026-10-21 03:34:00.889
565f1fd7-8d04-43a9-b07e-23f8ad917ab6	970b7f32-331f-4c9b-ba37-aa79e6e35699	IP15P-002	358291048291004	Blue Titanium	95	AVAILABLE	2026-10-20 07:51:53.595	2026-10-21 03:34:00.89
94230735-9661-4dfe-bc0e-438a99a5a629	a1f5483e-4859-45b4-8f5d-647be05e50da	IP15PM-001	358291048291001	Natural Titanium	99	AVAILABLE	2026-10-20 07:51:53.591	2026-10-21 03:34:00.894
173dc5ee-1f65-40fd-bc72-07866430b400	a1f5483e-4859-45b4-8f5d-647be05e50da	IP15PM-002	358291048291002	White Titanium	98	AVAILABLE	2026-10-20 07:51:53.594	2026-10-21 03:34:00.897
aa6179b4-4fcb-49cb-b623-3db365db43b1	2c1dbd1a-dfa1-49b1-a28f-686c6c502aab	IP16P-001	359012345678912	Desert Titanium	100	AVAILABLE	2026-10-21 03:34:00.898	2026-10-21 03:34:00.898
f662a738-9bb7-4890-b988-ac475b06850a	2c1dbd1a-dfa1-49b1-a28f-686c6c502aab	IP16P-002	359012345678913	Black Titanium	100	AVAILABLE	2026-10-21 03:34:00.899	2026-10-21 03:34:00.899
22c4fd98-7295-4bc9-b9bb-ecd77837eccc	5ac4e1ad-dab7-4d04-b902-3510541c319d	IP16PM-002	359012345678915	Natural Titanium	100	AVAILABLE	2026-10-21 03:34:00.902	2026-10-21 03:34:00.902
1c025436-1121-42ef-8eb0-4bf55d6fad59	5ac4e1ad-dab7-4d04-b902-3510541c319d	IP16PM-001	359012345678914	Desert Titanium	100	RENTED	2026-10-21 03:34:00.901	2026-10-21 03:34:00.915
64a9bb90-ed5f-4efa-9187-9411bedc8938	36b3f458-e93f-4733-a9ed-bdd458bd71e0	IP14P-001	358291048291007	Deep Purple	94	RENTED	2026-10-20 07:51:53.598	2026-10-21 03:34:00.92
\.


--
-- TOC entry 4882 (class 2606 OID 19063)
-- Name: admins admins_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.admins
    ADD CONSTRAINT admins_pkey PRIMARY KEY (id);


--
-- TOC entry 4886 (class 2606 OID 19065)
-- Name: bookings bookings_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.bookings
    ADD CONSTRAINT bookings_pkey PRIMARY KEY (id);


--
-- TOC entry 4888 (class 2606 OID 19067)
-- Name: iphone_models iphone_models_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.iphone_models
    ADD CONSTRAINT iphone_models_pkey PRIMARY KEY (id);


--
-- TOC entry 4892 (class 2606 OID 19069)
-- Name: iphone_units iphone_units_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.iphone_units
    ADD CONSTRAINT iphone_units_pkey PRIMARY KEY (id);


--
-- TOC entry 4880 (class 1259 OID 19070)
-- Name: admins_email_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX admins_email_key ON public.admins USING btree (email);


--
-- TOC entry 4883 (class 1259 OID 19071)
-- Name: admins_username_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX admins_username_key ON public.admins USING btree (username);


--
-- TOC entry 4884 (class 1259 OID 19072)
-- Name: bookings_bookingCode_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "bookings_bookingCode_key" ON public.bookings USING btree ("bookingCode");


--
-- TOC entry 4889 (class 1259 OID 19073)
-- Name: iphone_models_slug_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX iphone_models_slug_key ON public.iphone_models USING btree (slug);


--
-- TOC entry 4890 (class 1259 OID 19074)
-- Name: iphone_units_imei_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX iphone_units_imei_key ON public.iphone_units USING btree (imei);


--
-- TOC entry 4893 (class 1259 OID 19075)
-- Name: iphone_units_unitCode_key; Type: INDEX; Schema: public; Owner: postgres
--

CREATE UNIQUE INDEX "iphone_units_unitCode_key" ON public.iphone_units USING btree ("unitCode");


--
-- TOC entry 4894 (class 2606 OID 19076)
-- Name: bookings bookings_unitId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.bookings
    ADD CONSTRAINT "bookings_unitId_fkey" FOREIGN KEY ("unitId") REFERENCES public.iphone_units(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- TOC entry 4895 (class 2606 OID 19081)
-- Name: iphone_units iphone_units_modelId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.iphone_units
    ADD CONSTRAINT "iphone_units_modelId_fkey" FOREIGN KEY ("modelId") REFERENCES public.iphone_models(id) ON UPDATE CASCADE ON DELETE CASCADE;


-- Completed on 2026-11-26 22:25:02

--
-- PostgreSQL database dump complete
--

\unrestrict xVGCkkqlVAzapu6jBvq9vFF50abYlbzZqkGlyII8laWhXdhP7yhQf7XnVTrfhG8


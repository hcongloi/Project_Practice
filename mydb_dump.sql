--
-- PostgreSQL database dump
--

\restrict VuuQekJqc6k0EZZyhCaHgPhcTL4Af9mwh0tBk0FvvRDbnZsu9OtNTylUTX60dMq

-- Dumped from database version 18.0
-- Dumped by pg_dump version 18.0 (Debian 18.0-1.pgdg13+3)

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
-- Name: userrole; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public.userrole AS ENUM (
    'admin',
    'user'
);


ALTER TYPE public.userrole OWNER TO postgres;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: email_logs; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.email_logs (
    id integer NOT NULL,
    template_name character varying(255) NOT NULL,
    recipient character varying(255) NOT NULL,
    subject character varying(255) NOT NULL,
    sent_at timestamp with time zone DEFAULT CURRENT_TIMESTAMP,
    status boolean DEFAULT false NOT NULL,
    error_message text,
    body text
);


ALTER TABLE public.email_logs OWNER TO postgres;

--
-- Name: email_logs_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.email_logs_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.email_logs_id_seq OWNER TO postgres;

--
-- Name: email_logs_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.email_logs_id_seq OWNED BY public.email_logs.id;


--
-- Name: email_templates; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.email_templates (
    id integer NOT NULL,
    name character varying(255) NOT NULL,
    subject character varying(255) NOT NULL,
    body text NOT NULL,
    created_at timestamp with time zone DEFAULT CURRENT_TIMESTAMP,
    status boolean DEFAULT false,
    updated_at timestamp with time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.email_templates OWNER TO postgres;

--
-- Name: email_templates_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.email_templates_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.email_templates_id_seq OWNER TO postgres;

--
-- Name: email_templates_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.email_templates_id_seq OWNED BY public.email_templates.id;


--
-- Name: users; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.users (
    id integer NOT NULL,
    username character varying(255) NOT NULL,
    email character varying(255) NOT NULL,
    hashed_password text NOT NULL,
    created_at timestamp with time zone DEFAULT CURRENT_TIMESTAMP,
    role public.userrole DEFAULT 'user'::public.userrole,
    is_verified boolean DEFAULT false NOT NULL
);


ALTER TABLE public.users OWNER TO postgres;

--
-- Name: users_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.users_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.users_id_seq OWNER TO postgres;

--
-- Name: users_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.users_id_seq OWNED BY public.users.id;


--
-- Name: email_logs id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.email_logs ALTER COLUMN id SET DEFAULT nextval('public.email_logs_id_seq'::regclass);


--
-- Name: email_templates id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.email_templates ALTER COLUMN id SET DEFAULT nextval('public.email_templates_id_seq'::regclass);


--
-- Name: users id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users ALTER COLUMN id SET DEFAULT nextval('public.users_id_seq'::regclass);


--
-- Data for Name: email_logs; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.email_logs (id, template_name, recipient, subject, sent_at, status, error_message, body) FROM stdin;
1	user_verification	congloi3114@gmail.com	Template 'user_verification' not found	2025-11-02 07:30:12.50851+07	f	Template 'user_verification' not found or inactive.	
2	user_verification	congloi3114@gmail.com	Verify Your Email - Welcome, loihc!	2025-11-02 07:46:10.076128+07	f	(535, '5.7.8 Username and Password not accepted. For more information, go to\\n5.7.8  https://support.google.com/mail/?p=BadCredentials 98e67ed59e1d1-3407ef4c592sm3392469a91.1 - gsmtp')	<p> Hello loihc, Thank you for regiserting
3	user_verification	congloi1112@gmail.com	Verify Your Email - Welcome, loihc!	2025-11-02 07:46:39.514975+07	f	(535, '5.7.8 Username and Password not accepted. For more information, go to\\n5.7.8  https://support.google.com/mail/?p=BadCredentials d9443c01a7336-2952699cd48sm79512505ad.83 - gsmtp')	<p> Hello loihc, Thank you for regiserting
4	user_verification	congloi1112@gmail.com	Verify Your Email - Welcome, loihc!	2025-11-02 07:55:24.578273+07	t	\N	<p> Hello loihc, Thank you for regiserting
5	testhehe	congloi1112@gmail.com	Verify Your Email - Welcome, 	2025-11-03 06:41:12.35639+07	t	\N	<p> Hello , Thank you for regiserting
6	user_verification	test23232323@wacold.com	Verify Your Email - Welcome, test32323!	2025-11-04 09:11:09.504748+07	t	\N	<p> Hello test32323, Thank you for regiserting
7	user_verification	kavapev961@wacold.com	Verify Your Email - Welcome, kavapev961!	2025-11-04 09:12:53.146178+07	t	\N	<p> Hello kavapev961, Thank you for regiserting
8	user_verification	kavapev961@wacold.com	Template 'user_verification' not found	2025-11-04 09:24:04.67193+07	f	Template 'user_verification' not found or inactive.	
9	user_verification	kavapev961@wacold.com	Verify Your Email - Welcome, kavapev961!	2025-11-04 09:26:11.196359+07	t	\N	<p>Hello kavapev961,</p>\n\t<p>Thank you for registering with us. Please click the link below to verify your email address:</p>\n\t<p><a href="http://127.0.0.1:8000/verify-email?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoxMiwicHVycG9zZSI6ImVtYWlsX3ZlcmlmaWNhdGlvbiIsImV4cCI6MTc2MjI1MTk2OH0.mHDFj5HisIOatEGGHX_9PytP_FJ_mhDlPeYfiDlSbf0">Verify Email</a></p>\n\t<p>If you did not sign up, please ignore this message.</p>
10	user_verification	congloi1112@gmail.com	Verify Your Email - Welcome, congloi1112!	2025-11-05 01:34:30.475452+07	t	\N	<p>Hello congloi1112,</p>\n\t<p>Thank you for registering with us. Please click the link below to verify your email address:</p>\n\t<p><a href="http://127.0.0.1:8000/verify-email?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoxMywicHVycG9zZSI6ImVtYWlsX3ZlcmlmaWNhdGlvbiIsImV4cCI6MTc2MjMxMDA2Nn0.pV7HXwZMPclfLsEN9VXDYhfIFgetNuCowXfjq1igHak">Verify Email</a></p>\n\t<p>If you did not sign up, please ignore this message.</p>
11	password_reset	congloi1112@gmail.com	Password Reset Request for congloi1112	2025-11-05 02:26:56.997027+07	t	\N	<p>Hello congloi1112,</p>\n\t<p>We received a request to reset your password. You can reset it by clicking the link below:</p>\n\t<p><a href="http://127.0.0.1:8000/reset-password?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoxMywicHVycG9zZSI6InBhc3N3b3JkX3Jlc2V0IiwiZXhwIjoxNzYyMzEzMjEzfQ.pAQW0yPkGprWtg2dw00Em8IzSJrwTEp242vdhuIXeoc">Reset Password</a></p>\n\t<p>If you did not request this, please ignore this message.</p>
12	user_verification	daxori7331@nyfhk.com	Verify Your Email - Welcome, testdkne123!	2025-11-05 06:25:35.205034+07	t	\N	<p>Hello testdkne123,</p>\n\t<p>Thank you for registering with us. Please click the link below to verify your email address:</p>\n\t<p><a href="http://localhost:5173/verify-email?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoxNCwicHVycG9zZSI6ImVtYWlsX3ZlcmlmaWNhdGlvbiIsImV4cCI6MTc2MjMyNzUzMn0.lb0_vU9UNjX-KwbLKUkdRnfHrVYUdH4-oVQjSkyQlsA">Verify Email</a></p>\n\t<p>If you did not sign up, please ignore this message.</p>
13	user_verification	test@gmail.com	Verify Your Email - Welcome, testhehe!	2025-11-05 07:24:03.410064+07	t	\N	<p>Hello testhehe,</p>\n\t<p>Thank you for registering with us. Please click the link below to verify your email address:</p>\n\t<p><a href="http://localhost:5173/verify-email?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoxNSwicHVycG9zZSI6ImVtYWlsX3ZlcmlmaWNhdGlvbiIsImV4cCI6MTc2MjMzMTA0MH0.AaT1dKaRWtxX6xgPSSor71R0p5Vib9H2rGCnC7PJ3Rw">Verify Email</a></p>\n\t<p>If you did not sign up, please ignore this message.</p>
14	password_reset	daxori7331@nyfhk.com	Password Reset Request for testdkne123	2025-11-05 07:37:44.810431+07	t	\N	<p>Hello testdkne123,</p>\n\t<p>We received a request to reset your password. You can reset it by clicking the link below:</p>\n\t<p><a href="http://localhost:5173/reset-password?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoxNCwicHVycG9zZSI6InBhc3N3b3JkX3Jlc2V0IiwiZXhwIjoxNzYyMzMxODYxfQ.5dGPm_RUqQwhXo3xHv-_raNrqo4eSXahrQaMgufRJSg">Reset Password</a></p>\n\t<p>If you did not request this, please ignore this message.</p>
15	user_verification	congloi3114@gmail.com	Verify Your Email - Welcome, congloi3114!	2025-11-05 07:53:26.824412+07	t	\N	<p>Hello congloi3114,</p>\n\t<p>Thank you for registering with us. Please click the link below to verify your email address:</p>\n\t<p><a href="http://localhost:5173/verify-email?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoxNiwicHVycG9zZSI6ImVtYWlsX3ZlcmlmaWNhdGlvbiIsImV4cCI6MTc2MjMzMjgwM30.xIQaQCuVWIx_BBA3vmmw68uCjYAGoAIiUfLN1QxrBpA">Verify Email</a></p>\n\t<p>If you did not sign up, please ignore this message.</p>
\.


--
-- Data for Name: email_templates; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.email_templates (id, name, subject, body, created_at, status, updated_at) FROM stdin;
1	user_verification	Verify Your Email - Welcome, {{username}}!	<p>Hello {{username}},</p>\n\t<p>Thank you for registering with us. Please click the link below to verify your email address:</p>\n\t<p><a href="{{verification_link}}">Verify Email</a></p>\n\t<p>If you did not sign up, please ignore this message.</p>	2025-11-04 16:23:06.268676+07	t	2025-11-04 16:23:06.268676+07
2	password_reset	Password Reset Request for {{username}}	<p>Hello {{username}},</p>\n\t<p>We received a request to reset your password. You can reset it by clicking the link below:</p>\n\t<p><a href="{{reset_link}}">Reset Password</a></p>\n\t<p>If you did not request this, please ignore this message.</p>	2025-11-04 16:23:06.268676+07	t	2025-11-04 16:23:06.268676+07
3	test_email	Test Email from System	<p>Hello {{username}},</p>\n\t<p>This is a test email from our system to confirm that email sending is working properly.</p>\n\t<p>Sent at: {{timestamp}}</p>	2025-11-04 16:23:06.268676+07	t	2025-11-04 16:23:06.268676+07
4	admin_notification	System Notification - {{event_name}}	<p>Dear Admin,</p>\n\t<p>An event occurred in the system:</p>\n\t<ul>\n\t\t<li><b>Event:</b> {{event_name}}</li>\n\t\t<li><b>User:</b> {{username}}</li>\n\t\t<li><b>Time:</b> {{timestamp}}</li>\n\t</ul>\n\t<p>Please check the admin panel for more details.</p>	2025-11-04 16:23:06.268676+07	t	2025-11-04 16:23:06.268676+07
\.


--
-- Data for Name: users; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.users (id, username, email, hashed_password, created_at, role, is_verified) FROM stdin;
2	loihc	loihc@fpt.com	$2b$12$3nvoGR0AsMejzwvNv.uTgeSx0OZhKrXM0WBeh7itTCIAPCA1KDDdi	2025-10-31 08:01:06.687448+07	user	f
1	admin	admin@fpt.com	$2b$12$eftVDeUgWlRWdJ1tTKlzVe3KNfnTJ5zFzExtVRPRfhXLm1rbkZeJK	2025-10-31 07:59:23.838018+07	admin	f
3	test_dk_user	test_dk@fpt.com	$2b$12$MwqJmy5qIlFz/6di01n.SeH18AqRju66x9QUhY2vqzsbXS6YoJjzC	2025-11-04 04:03:24.729356+07	user	f
7	test22	test22@wacold.com	$2b$12$EXZ6PmYhksVoFdtB.D6Nt.CgZ3uNQVt7gyerfDgetX9KbvhKbE1ri	2025-11-04 08:58:36.643532+07	user	f
8	test2233	test2233@wacold.com	$2b$12$kM0ZbLQGfUabC7a0Eq7zAepUAk9ZcaTbS2lKLQ3p5pZ38.MEVKVgW	2025-11-04 09:00:04.99618+07	user	f
9	test32323	test23232323@wacold.com	$2b$12$dyL174M4EoGSka3d.DwJtuQuOXhuN0WKETGnkKJF7IIqi1GK4UUdy	2025-11-04 09:11:06.624599+07	user	f
6	kavapev9612	kavapev9612@wacold.com	$2b$12$VsgDpUHxTeQ052cX5XrGt.1LR5rp.ZvG3e6YB4MeTKuqRVeEMQvTy	2025-11-04 08:35:25.175198+07	user	f
10	kavapev9614	kavapev9614@wacold.com	$2b$12$MePvC4lyykvFz2cJu5K9S.CkQHHO9gqRdD45/uQmxq0kWXZ7osskS	2025-11-04 09:12:50.304702+07	user	f
11	kavapev9615	kavapev9615@wacold.com	$2b$12$uA0.eg0obZSeVYclStalSu2i3I7BuUADZB90hpqh330pAEfUGgl1C	2025-11-04 09:24:04.664573+07	user	f
12	kavapev961	kavapev961@wacold.com	$2b$12$8tIfSRBBal15z5Bml1iIv.0MOLpORBsWca9jZ0EIiORKX86cPVqRO	2025-11-04 09:26:08.055306+07	user	f
4	congloi11124	congloi11124@gmail.com	$2b$12$twgFw1YK7xv2T25lnpHgW.8gYdtpdMYrWoeElmkbRVf1FAKlTBLRC	2025-11-04 08:24:28.91586+07	user	f
13	congloi1112	congloi1112@gmail.com	$2b$12$ETwM19w1I9EjhmiKS6NUWeVmvla3600LF5orwF6LdAusNLxVFLLVu	2025-11-05 01:34:26.686205+07	user	t
15	testhehe	test@gmail.com	$2b$12$p.XPHMVxklqFqhnTheD6LOqbqSYckQa4RWty2s3qWZpV0/bfsfcnC	2025-11-05 07:24:00.085732+07	user	f
14	testdkne123	daxori7331@nyfhk.com	$2b$12$Vz96.ipxAEfrf9vjNK5muu20M9MWn31VuZk9tBo0Ps1Osgm6pgIM6	2025-11-05 06:25:32.000957+07	user	t
5	congloi123123	congloi123123@gmail.com	$2b$12$vQmhTvzrQAYPeeK.86/ktOapJzByUHPVZTG98MwDtAFXdAZlo.HwC	2025-11-04 08:29:25.751774+07	user	f
16	congloi3114	congloi3114@gmail.com	$2b$12$ywIk7VDzzeBdG8chAyTCa.ic2JOmoJV/GEZyF1xDEEOmcPSrB2rAq	2025-11-05 07:53:23.62621+07	user	t
\.


--
-- Name: email_logs_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.email_logs_id_seq', 15, true);


--
-- Name: email_templates_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.email_templates_id_seq', 4, true);


--
-- Name: users_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.users_id_seq', 16, true);


--
-- Name: email_logs email_logs_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.email_logs
    ADD CONSTRAINT email_logs_pkey PRIMARY KEY (id);


--
-- Name: email_templates email_templates_name_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.email_templates
    ADD CONSTRAINT email_templates_name_key UNIQUE (name);


--
-- Name: email_templates email_templates_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.email_templates
    ADD CONSTRAINT email_templates_pkey PRIMARY KEY (id);


--
-- Name: users users_email_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_email_key UNIQUE (email);


--
-- Name: users users_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_pkey PRIMARY KEY (id);


--
-- Name: users users_username_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_username_key UNIQUE (username);


--
-- PostgreSQL database dump complete
--

\unrestrict VuuQekJqc6k0EZZyhCaHgPhcTL4Af9mwh0tBk0FvvRDbnZsu9OtNTylUTX60dMq


'use strict';

// ================================================================
//  PREMIUM KEY SYSTEM
// ================================================================
const PREMIUM_KEYS = new Set([
  'DM-ZBJ0-T9MR-3C9V',
  'DM-IWE2-TU2N-MRAN',
  'DM-K50G-4VMF-S955',
  'DM-6YIA-QEC9-OKIH',
  'DM-RV7I-VHZM-SMGT',
  'DM-DN7Q-ANPD-6SZM',
  'DM-4TOU-JSNA-5GCB',
  'DM-VJBE-WCJ2-XY53',
  'DM-GQ8T-0WWX-DU4F',
  'DM-GU54-LKQE-FX6Y',
  'DM-37K7-XFKI-SIML',
  'DM-R96X-J8Z8-PHY7',
  'DM-44Q1-6I36-ZIHN',
  'DM-5BHM-UZXD-DEHV',
  'DM-ZLZK-0S0W-I16B',
  'DM-6UCV-PQPH-R4BW',
  'DM-D97I-88FR-VS5N',
  'DM-F6U8-Z1FP-LL28',
  'DM-WAYZ-XUMP-5TTA',
  'DM-13UT-81Q9-6PMS',
  'DM-RI9T-GYJ7-ZO9K',
  'DM-WYYM-1DX1-0IKR',
  'DM-YV82-IVRD-M8XL',
  'DM-EWCQ-SH88-87SJ',
  'DM-QGBM-VJQ4-9IGO',
  'DM-4YER-DFAO-EUAW',
  'DM-XZKX-BLMC-XQPG',
  'DM-X7XD-DY5C-498J',
  'DM-DH2U-5QWF-C5BC',
  'DM-OVE4-3HXY-HLQS',
  'DM-FM3O-SV4S-DXQF',
  'DM-APZ9-HY7J-TLJ8',
  'DM-L16Q-LP92-CNJX',
  'DM-WUJ4-5LRP-KMJN',
  'DM-IQTK-LBZ8-AN83',
  'DM-WH7V-KWG4-PYMK',
  'DM-BW3N-M3W0-HL51',
  'DM-AFQ4-PEOL-G0IQ',
  'DM-4PVH-YK21-VILE',
  'DM-VZW1-0YNS-4EPI',
  'DM-WWV5-66G3-EPE7',
  'DM-9SXL-FTTD-DOO5',
  'DM-4467-UYE3-S5QY',
  'DM-L1XB-QYA0-ZQN0',
  'DM-J6CX-MNIW-39TU',
  'DM-CU31-A9H6-G99H',
  'DM-WDO7-4V4T-OJ1Q',
  'DM-GGAI-H7HJ-06H2',
  'DM-5AMZ-CV9U-OFKI',
  'DM-ISQT-W832-D2CG',
  'DM-Y2JZ-UQWP-OTKR',
  'DM-ANYB-WZ3Z-H517',
  'DM-9OGD-58OS-35J2',
  'DM-KWMY-HXW3-Q9FQ',
  'DM-AZ5G-C2VB-LHQU',
  'DM-LMIM-QRA2-W40V',
  'DM-7LP9-LQE8-I2WC',
  'DM-L3B4-T5DL-JDZ2',
  'DM-098K-6EYT-JJ9C',
  'DM-31SC-Z4W6-8AWY',
  'DM-1PFD-PZPA-EGYH',
  'DM-8EZQ-GUWE-KK82',
  'DM-A2NW-OA0P-3VO3',
  'DM-I7XN-SPWO-RHJN',
  'DM-MFFT-DY6V-X4WU',
  'DM-0LGK-CN7M-WJP2',
  'DM-XYFE-MI27-WS5B',
  'DM-X94Z-JTPA-I49O',
  'DM-GGRA-R0ED-WJ6V',
  'DM-VJNY-R7D9-RQY4',
  'DM-MROI-OOHZ-Z1L0',
  'DM-K9BX-AN8H-AS4J',
  'DM-G04R-X33O-3H96',
  'DM-5MYQ-8JIZ-6DOM',
  'DM-XCZD-HAXK-2W77',
  'DM-AN1S-3H8Z-RAA7',
  'DM-7LUF-GMGQ-3QRV',
  'DM-8051-WYWJ-MU6J',
  'DM-XY6Z-PHY9-ZBV4',
  'DM-O8U5-VX6J-59RG',
  'DM-EIKL-RUEF-QPWY',
  'DM-07EI-6RHZ-SIUT',
  'DM-O84P-OPDW-ZE8Q',
  'DM-L49K-4JO0-N3K2',
  'DM-1LNK-AMG9-EGLR',
  'DM-JSDW-T8OF-8LRM',
  'DM-5X10-YUXT-EO8Q',
  'DM-GF8F-VDI0-A9VJ',
  'DM-JFFY-CN0V-UHRP',
  'DM-FCMW-677E-PD69',
  'DM-EB5T-FDLQ-VFUK',
  'DM-UH5U-TNO2-NWPX',
  'DM-2BTS-5N31-JLUJ',
  'DM-54JF-AA33-Y0G2',
  'DM-AT18-A5I5-RUJB',
  'DM-ZJQ3-DK8Q-NIEZ',
  'DM-PT2L-HKL4-KWBK',
  'DM-SEFL-APNE-XZ0R',
  'DM-CH5S-5O9L-VC3J',
  'DM-BJ2V-SEYR-IY08',
  'DM-XQJU-OWS1-UC5D',
  'DM-B8LC-RI68-KLYA',
  'DM-8MX9-7HY7-2FZD',
  'DM-FFV5-US0S-O4D2',
  'DM-OCMY-D2MO-8IZV',
  'DM-N44B-BK7Y-T1O0',
  'DM-O32G-PLBV-T9YC',
  'DM-LWKX-JY98-LG6N',
  'DM-1G2U-XW12-UNKX',
  'DM-CIK9-GDJZ-FKQM',
  'DM-0HFA-KWBH-V8RL',
  'DM-HPSF-1SKM-HUEY',
  'DM-3I00-7Y22-0GU6',
  'DM-DDMB-RGU2-0BIZ',
  'DM-E11J-6YGQ-TWDC',
  'DM-ZHJM-T05N-83TR',
  'DM-CPIQ-NPHI-JCBP',
  'DM-TDOA-UAZ2-8FWT',
  'DM-I9T1-FBYB-2OCD',
  'DM-L6ZK-VR0R-0PES',
  'DM-QS1M-UWAL-WIJE',
  'DM-N9S0-V53F-XIUK',
  'DM-9IT6-W17Y-A7X2',
  'DM-TPON-PZNU-W9PI',
  'DM-J194-32RV-A5ZB',
  'DM-HLU7-8Q00-I3PC',
  'DM-WF18-GT9Q-68IJ',
  'DM-I1DG-FCCH-QTN9',
  'DM-V2XG-HLQK-D0GO',
  'DM-FKAD-NGLW-YK01',
  'DM-84VF-4J80-D6Z7',
  'DM-U0I2-QY9Z-CMZQ',
  'DM-8MYG-TL7I-P3BU',
  'DM-HUXT-J76K-03UN',
  'DM-7GHS-A5G1-1YC6',
  'DM-POVN-C1CX-9PT8',
  'DM-D1AY-W5NT-AR1E',
  'DM-5BV8-46B5-MJYO',
  'DM-9RX3-R43D-YE55',
  'DM-GB1R-5YGO-V3FS',
  'DM-CB5M-FIJL-E8VI',
  'DM-GOSJ-JVY2-EDMV',
  'DM-L322-YFZW-D48J',
  'DM-S6TR-ELT0-2PUZ',
  'DM-0G1L-BZUF-MZYD',
  'DM-DVQR-XZCJ-YJ5R',
  'DM-FCJJ-W3B7-U4QW',
  'DM-1GPJ-2SMT-Y5RY',
  'DM-3F5E-LMJW-L7UL',
  'DM-O85W-LNSV-HC5T',
  'DM-FF4L-D7MI-0NPZ',
  'DM-FACC-V3VN-G3U8',
  'DM-SW29-W8ZX-3DY4',
  'DM-WZ4X-8L91-GQSM',
  'DM-IUXN-ROQ1-GRQ5',
  'DM-2BQD-YVXM-J95J',
  'DM-L1JA-TFR9-14F2',
  'DM-B354-ZL85-RKPS',
  'DM-DJQ1-1O1R-J9T2',
  'DM-MZXW-WXCF-MQE8',
  'DM-04RF-3HIM-HWZS',
  'DM-VR35-13BW-4SCN',
  'DM-72RM-7CQD-5CFB',
  'DM-59GA-OWSR-6A61',
  'DM-AF0W-XSPI-OA5E',
  'DM-D5DW-KGI3-JQBN',
  'DM-JLAV-5BFI-OXE2',
  'DM-FFPU-CS82-GWD4',
  'DM-GKM2-UD0X-ZLFC',
  'DM-BTC6-F4F5-S2K8',
  'DM-7RAY-E8Y6-YRNE',
  'DM-98Z2-3XI4-G9PL',
  'DM-G6S9-LKI7-L40T',
  'DM-1L0Q-HVKC-YVPV',
  'DM-75WO-FHR5-WVK8',
  'DM-YMQ0-HYEN-JQDX',
  'DM-NM7V-MDNF-Y0TF',
  'DM-G8Y9-12GP-1117',
  'DM-J8GR-0JTY-WH74',
  'DM-H1S2-CTRK-U6CF',
  'DM-NWB5-5TK5-I4Y6',
  'DM-V3SJ-C08L-0PMY',
  'DM-W31R-K75F-63P1',
  'DM-9W4P-J9LF-VRX7',
  'DM-RL3W-RBRY-F4H4',
  'DM-DOSJ-SEQ3-K4L6',
  'DM-JD42-QQS8-8ULA',
  'DM-C3UO-CWN0-AITU',
  'DM-36TG-CQU6-GGEK',
  'DM-L7WM-7T5N-8YGQ',
  'DM-GKYH-P5K0-1JHV',
  'DM-3X2Q-JWJ3-PC46',
  'DM-5KTA-ONUC-PRVE',
  'DM-MJBO-QZOM-S584',
  'DM-8HM7-C3PY-8O4Z',
  'DM-H24P-HBB3-1J74',
  'DM-WHZN-MAO3-1HTL',
  'DM-0P06-J0BY-BZDI',
  'DM-CESH-KY1P-AWB8',
  'DM-H5PT-JNFH-4YJC',
  'DM-0A70-UNBW-730Z',
  'DM-R06J-P594-ARW4',
  'DM-A0PX-THIM-QBHC',
  'DM-VSM1-P2YA-F9B0',
  'DM-H7M4-67NA-HK4X',
  'DM-5YZ1-6XA2-H2OY',
  'DM-YDF1-0JHR-2EEG',
  'DM-J2G3-267T-W8RH',
  'DM-N2OH-K56X-SFQD',
  'DM-L5PG-SPGJ-A79S',
  'DM-YMIX-2RPH-5WDE',
  'DM-3EB2-QHLP-Z3DA',
  'DM-OJGF-HJI5-F62J',
  'DM-SHVV-ZCUZ-XFYW',
  'DM-A9UJ-UV0U-JJFA',
  'DM-QYQ1-TTRB-DO71',
  'DM-WE6Y-12DG-D3WP',
  'DM-BP1G-ALI9-UB8Y',
  'DM-3IPY-1BRR-IMLX',
  'DM-04OQ-Y1TQ-G4V5',
  'DM-47TV-U1B9-77GT',
  'DM-67LG-SRWX-ZHQX',
  'DM-YEA4-AV42-G3M1',
  'DM-1T2B-IMPL-YUGU',
  'DM-86AO-4H31-O0IX',
  'DM-XRO6-XSQ1-47W4',
  'DM-Q60Q-K9KK-D9IE',
  'DM-OUJS-R36X-ZPEB',
  'DM-FHDO-TSQ8-WYPE',
  'DM-6B8L-ABRK-MPWT',
  'DM-2O1S-UHXC-6TNK',
  'DM-YUGO-ITJ4-8QE8',
  'DM-BN3W-PKE7-09N7',
  'DM-WNDC-NMM1-OOYA',
  'DM-ZLOO-6X4N-Q2CT',
  'DM-3OGX-3A56-4DTG',
  'DM-8F4I-25EW-WVUS',
  'DM-8XJR-TFHL-ADAW',
  'DM-VB5A-W424-IQT1',
  'DM-QOS6-5CM6-Q4SR',
  'DM-5Q5X-CWXJ-V0OF',
  'DM-EZXS-0PIN-6DFN',
  'DM-IL4D-S9ZJ-IEAN',
  'DM-3TJ4-6VNO-B1LH',
  'DM-47OR-0ELA-I4B7',
  'DM-NNCN-XWTB-2JRU',
  'DM-A019-11OM-U917',
  'DM-AXVF-H9DR-GFYO',
  'DM-8Q0C-GT72-EFZI',
  'DM-GBC4-8TOV-382M',
  'DM-OOD7-34HR-DC7Z',
  'DM-BKU9-J8IP-EL1F',
  'DM-5ZD4-HHRN-I7AM',
  'DM-S6V5-5XRA-8EZQ',
  'DM-DEF3-X1AO-HYVV',
  'DM-37KI-FRH8-Q8KK',
  'DM-8L0U-QLUU-1MIJ',
  'DM-82CX-A0JR-ZADV',
  'DM-F1IX-TL3L-TGPO',
  'DM-341U-Q3QL-DMCJ',
  'DM-5P0G-827H-6QIJ',
  'DM-C0OO-8O0L-126A',
  'DM-Z016-RMG7-GVKJ',
  'DM-7JYQ-6NZ1-J3Z0',
  'DM-46HB-7UXG-OWHZ',
  'DM-V4QB-O53B-XESN',
  'DM-6MK9-I3I2-7F0F',
  'DM-WWH4-CJ0U-0FH1',
  'DM-D9JY-13C6-S3P1',
  'DM-6DUP-KM34-YNNK',
  'DM-CLY1-46WC-DM92',
  'DM-9LO8-Y880-QQUH',
  'DM-48BE-D84W-KVI6',
  'DM-JZZS-GS0D-SZ2J',
  'DM-V61A-6VD4-LH8S',
  'DM-JXVA-38Q3-821X',
  'DM-H4EO-9XGU-26CP',
  'DM-W29Z-I1G3-KIUZ',
  'DM-CDQJ-SAZ2-GJDX',
  'DM-RWSL-KVNE-Y0F7',
  'DM-YHRH-YZSC-VCFH',
  'DM-Q4YP-KVGF-NK3Z',
  'DM-W0MX-Z0L2-HUA5',
  'DM-QOIE-G6TX-W5YQ',
  'DM-9GDF-PZTN-P24I',
  'DM-10CN-I7W5-K4X0',
  'DM-XMJS-96JV-2IZ4',
  'DM-8XSZ-DQFG-ELFT',
  'DM-DPHM-TDWF-MCUM',
  'DM-XJGR-P21T-6H2F',
  'DM-Q2XP-QD11-ASBQ',
  'DM-0KVA-RIH8-956E',
  'DM-4Y9I-X7B9-F46X',
  'DM-CK6B-3ZNP-LRJU',
  'DM-OWVQ-UD8D-RL38',
  'DM-4C6P-7IIB-TGAG',
  'DM-H73K-ZK9D-PIFG',
  'DM-HRSO-8BGK-IJBP',
  'DM-NYM7-AY3H-LUTB',
  'DM-3GQL-BB1X-PX83',
  'DM-V152-2JN6-9GH1',
  'DM-6TLW-EL0H-TM06',
  'DM-8L9Q-SW0K-JYEC',
  'DM-B8L5-JXBH-J0L0',
  'DM-AFZF-FH1L-LHXW',
  'DM-3DY6-AGHM-0VQT',
  'DM-0R6O-LI21-79WG',
  'DM-UTOL-JSVN-DF4Y',
  'DM-QMGB-IK5F-B1UV',
  'DM-O7PG-U7YU-PVIW',
  'DM-FUT5-9Q5H-05KE',
  'DM-C1GV-P08C-50XM',
  'DM-QLMI-7JFM-3OQU',
  'DM-MJGM-O86V-TNOS',
  'DM-I9FG-IN10-375I',
  'DM-1YOH-1PUP-Y395',
  'DM-1KJ3-T1Q2-Q1A9',
  'DM-6L8U-KK31-EYDE',
  'DM-NS33-0M0P-UOR2',
  'DM-2XME-RH2S-Z8EP',
  'DM-OGQO-HL63-BWYW',
  'DM-J36S-CA2X-F8T6',
  'DM-39WO-XZJX-5KIV',
  'DM-NMKG-U6YM-ZADD',
  'DM-0XR7-YXIU-7GIY',
  'DM-7G0R-MSLL-U5NR',
  'DM-M2H4-ND0W-JI3O',
  'DM-QEBS-PR42-5D2C',
  'DM-EQEA-S09R-GVCD',
  'DM-LY0G-C3BL-8WY3',
  'DM-87NP-MKOK-47PG',
  'DM-QR6Z-3L2I-9G8T',
  'DM-O369-35L8-7SN6',
  'DM-GYHW-KAF4-JPLI',
  'DM-DPUN-5SMC-OSJK',
  'DM-J73N-AP0R-AHH4',
  'DM-ICRJ-M7OK-8QF8',
  'DM-1WZI-8FM2-U3ZM',
  'DM-AEKD-EXKJ-8VTD',
  'DM-H446-X9BP-C0EB',
  'DM-Q1TI-TZDT-Z9Q3',
  'DM-7XR6-OODU-JO9Z',
  'DM-6S3D-OZXB-VKT1',
  'DM-HYLT-0T5A-XBGF',
  'DM-WZIJ-H82K-26ZK',
  'DM-7EPL-X2P8-7JQ0',
  'DM-6BCY-I74T-FI3E',
  'DM-22WE-EQ19-RPS0',
  'DM-BED1-J51P-LL7W',
  'DM-HKOU-I3ME-B6BE',
  'DM-KZDR-NX89-DMT2',
  'DM-KEFM-4Q6Z-MX0G',
  'DM-XYW5-7U7C-KKD1',
  'DM-CKRO-VEA3-Y7LD',
  'DM-WHNH-3SOA-REXV',
  'DM-WFDG-VFV1-ZS0P',
  'DM-8MNT-4EI8-GUF7',
  'DM-SPAD-JWT5-KVFF',
  'DM-LWRR-37Z8-DYJ9',
  'DM-AYLI-MB8M-XR7W',
  'DM-W8F6-7VKM-LOJ3',
  'DM-LMPL-EQ1N-7IT3',
  'DM-KHTA-VKH7-4AKG',
  'DM-MCRI-0AS0-SOJ4',
  'DM-5V97-PNIG-E1C0',
  'DM-KM89-LLOL-6UOG',
  'DM-JWBL-DYAT-H8PO',
  'DM-LE9B-04BZ-66U2',
  'DM-1A99-JVAP-WX26',
  'DM-WQRZ-944M-FOCE',
  'DM-V8IV-IGOK-MYDK',
  'DM-5P8K-56ZP-JNK7',
  'DM-YQN3-IW94-UBZV',
  'DM-KY2I-4HOE-CV3W',
  'DM-KVL7-RKWN-MRQX',
  'DM-1UR0-IIGE-R5ZM',
  'DM-0L0K-L3XP-BRL7',
  'DM-FMH8-0W7M-2J89',
  'DM-TU3G-7P3V-57XN',
  'DM-O1WQ-H6EF-3QHZ',
  'DM-WOD6-63NW-XUAU',
  'DM-RRI8-XX01-EG1U',
  'DM-0QVH-FQC9-7HAI',
  'DM-JZI1-FU9Z-0YZ5',
  'DM-U03D-I8VP-KYCC',
  'DM-ZTJL-KOCA-UN4S',
  'DM-896C-Z3J0-PRMD',
  'DM-LZME-5OGT-SWT5',
  'DM-ZR8X-N2SU-KD0A',
  'DM-IHO0-CLZR-1KBE',
  'DM-PM0E-E8H6-XUST',
  'DM-PMNW-KNA6-1D7A',
  'DM-M0LS-GCTO-IAG1',
  'DM-JZWM-QL2R-MK3B',
  'DM-6G1U-FZOZ-4N98',
  'DM-XXXQ-40C2-CLAQ',
  'DM-OJGJ-7S3J-XZ3B',
  'DM-9RBC-ZEGR-81NY',
  'DM-YKX6-ZLRD-0XOY',
  'DM-X82Z-TVVT-FWQ0',
  'DM-LT0T-NZPX-IGES',
  'DM-94BW-F4W9-PHAF',
  'DM-5LTU-SP6F-UL7U',
  'DM-5IZ5-WJ7C-57H8',
  'DM-RQZL-MLYE-TY4L',
  'DM-3G2D-ER9Y-B5CL',
  'DM-G74U-AR9I-BBR7',
  'DM-D83C-2YE7-PHFJ',
  'DM-93TH-CXZZ-R5Z8',
  'DM-BR3S-YEWT-PAOJ',
  'DM-32NN-JWAZ-ZXTI',
  'DM-14M4-EJFB-AOPR',
  'DM-055D-7BI7-MO8N',
  'DM-OGOE-QNT3-06M5',
  'DM-XMKB-CEAR-7IT1',
  'DM-S0L5-3BFS-P9NJ',
  'DM-N8W8-GR4X-U02A',
  'DM-U19R-D1A6-3IYK',
  'DM-F7QN-NYED-T0VA',
  'DM-EIPK-TPON-C93E',
  'DM-ROS9-FYS6-K63K',
  'DM-XECI-9BAB-86OZ',
  'DM-XK6N-UQY6-VLJD',
  'DM-MJB7-7ZGN-42A4',
  'DM-331Q-IPSB-JV1J',
  'DM-CBJU-1A2P-UYGV',
  'DM-WRY7-JH5C-HPKH',
  'DM-TMCA-PQZ4-OE75',
  'DM-3FYM-38DV-K3FI',
  'DM-LTON-7T8L-IGTE',
  'DM-UK3G-ABGG-S5ZI',
  'DM-8NWX-3W23-QETE',
  'DM-0MM6-9XAX-P8F3',
  'DM-932V-LGGE-8RFF',
  'DM-CR4Z-SOMP-J6VR',
  'DM-4THM-Z54H-I2KV',
  'DM-W6BZ-3IHJ-SOT7',
  'DM-JSRX-T49D-T2NA',
  'DM-FDI8-7IGJ-RK4O',
  'DM-0Y3B-QNG4-C97M',
  'DM-ZK0H-963M-GAE7',
  'DM-2V4J-CHQP-AUBM',
  'DM-LMV4-K2AK-UY31',
  'DM-IM36-PA30-UDTH',
  'DM-1L2C-RRDN-INLG',
  'DM-GSCT-SEQU-N82H',
  'DM-O19X-72VZ-SWBW',
  'DM-PLIV-NAGF-8RAL',
  'DM-BUP7-H5PS-G20K',
  'DM-TI2E-A3EP-6NJW',
  'DM-XGU0-RF7P-8CQ6',
  'DM-MMQC-2KD1-XVJ4',
  'DM-M5XT-W6YT-WJ3O',
  'DM-P9P9-J5AU-Q1JO',
  'DM-DGIV-1X85-3A3W',
  'DM-V5RO-GDDT-ZB8J',
  'DM-9WNT-NGJK-2NVY',
  'DM-2A2N-VRSS-U4W4',
  'DM-ZKJ0-WOBS-07PH',
  'DM-EX1O-859D-Y09E',
  'DM-4XAS-PK41-0U8K',
  'DM-G27J-94J9-NEDY',
  'DM-MSD7-8BKW-2LDP',
  'DM-LY67-IV7Z-PWHT',
  'DM-D2D7-RA7D-B6VO',
  'DM-901M-T4Z8-DGOY',
  'DM-8R1V-FZZC-7OBQ',
  'DM-FDX0-ES40-8VCE',
  'DM-929D-EO5E-7ZUH',
  'DM-IX2Y-DIKW-WA4B',
  'DM-1T87-ZPTJ-YYMX',
  'DM-THCX-S0RU-ZCGW',
  'DM-KNTQ-YLKB-D5TS',
  'DM-SAVO-QLLR-F29V',
  'DM-1SCO-WD6P-BTK6',
  'DM-UI3N-ESLV-9AF9',
  'DM-55YC-C7D6-GLYU',
  'DM-TEF8-08P3-0ANP',
  'DM-UZCA-DV49-AHGT',
  'DM-9LKH-TV0H-GEAI',
  'DM-M4V6-ZIW1-AU8W',
  'DM-NGSX-CN03-MS3K',
  'DM-YQ9F-Q5HN-VVJ9',
  'DM-VGAT-ESCF-47R5',
  'DM-F4HL-CVRQ-D8SV',
  'DM-P3E9-0VD0-HPFM',
  'DM-VS0D-QUYH-68DA',
  'DM-CQ10-4M5Z-HR8T',
  'DM-PTRQ-2CNC-3C69',
  'DM-VO9I-R6N5-45II',
  'DM-63ER-GSVJ-ZV1J',
  'DM-PDZ1-KWZN-4CFE',
  'DM-EM1E-5796-JRLY',
  'DM-60PI-A2XH-KYT3',
  'DM-NVLX-CQSL-71C0',
  'DM-EDD4-KHRL-BBKB',
  'DM-F1CR-4QTP-356U',
  'DM-D268-YYAO-DODH',
  'DM-GKXP-D8JF-S8T5',
  'DM-D4IP-T0Q8-YPOX',
  'DM-IADO-F6JS-2YLU',
  'DM-JVCX-26NV-KYJ4',
  'DM-I6WW-9GDH-W80G',
  'DM-DIUM-UC41-1R1B',
  'DM-NY8R-7PK6-9VI3',
  'DM-NLYZ-22FX-M1ON',
  'DM-RQKH-LK2S-2ZIO',
  'DM-OHFF-5PG1-NVJN',
  'DM-OX34-Q74X-HPLG',
  'DM-IEXE-ZQH6-TUPX',
  'DM-BP1H-11JL-B9JS',
  'DM-1DE5-ZKZQ-PE3J',
  'DM-SBLF-8ARR-X1DU',
  'DM-AJTA-DA29-81SV',
  'DM-Y6HY-IJWC-UJ5M',
  'DM-R0W3-I7PK-KL9H',
  'DM-J45S-6DUG-DEQJ',
  'DM-O4Q3-I6ET-KZTB',
  'DM-IP8R-DJ33-W63L',
  'DM-66S4-DK8E-V18N',
  'DM-8WDM-WRPC-B012',
  'DM-ZGTO-724J-939I',
  'DM-LRSY-CJIL-YJ2K',
  'DM-7PA2-13MR-DBVG',
  'DM-5DHO-H7E4-6PUJ',
  'DM-JQAM-6M2V-I62I',
  'DM-7AKL-11D3-VFNR',
  'DM-TUJ1-86H3-APOS',
  'DM-Q2VP-XLJU-YQZT',
  'DM-OF9X-3B0Z-Z3NB',
  'DM-RHVX-2U7O-0RMV',
  'DM-5M2H-UN77-OSGE',
  'DM-GGUI-FW0R-ECLO',
  'DM-0HSB-PQY6-1JOO',
  'DM-T79N-MQEZ-6XWC',
  'DM-BCVY-DY6D-YTVT',
  'DM-LLV6-M6S4-VEE0',
  'DM-GDYU-7Q0T-FPIB',
  'DM-GYF5-WME9-2403',
  'DM-RC3V-AIAU-6ZQ4',
  'DM-MTFY-A3WO-RF4I',
  'DM-VG9N-5U0F-D333',
  'DM-HW3N-UAI0-2KQQ',
  'DM-CKE2-WU4V-8OVL',
  'DM-I1A7-5WID-VLS6',
  'DM-XAHP-YO89-P48D',
  'DM-DF3L-Z2LS-FTCJ',
  'DM-KOMR-TNDX-I0PM',
  'DM-R1PF-K6LS-C6Z9',
  'DM-P0BZ-EQS4-7DYQ',
  'DM-SP0J-AHVI-BL1U',
  'DM-OXDC-8CMH-G1W1',
  'DM-60PB-FTK0-ZEH5',
  'DM-1QR4-1BIS-YFF1',
  'DM-CP8S-4PVB-2QJH',
  'DM-XV0I-TRU1-7GDR',
  'DM-EE5C-W2W1-JDNA',
  'DM-7KPW-OSAO-R7GM',
  'DM-9ROX-7ZWZ-NM33',
  'DM-ZCSC-H78X-6BAA',
  'DM-IQ31-23UX-U7S2',
  'DM-BZHX-SYS4-WPA2',
  'DM-15WH-MG2G-R29D',
  'DM-1WZU-4V1B-4KR5',
  'DM-O1T9-I6HL-K698',
  'DM-RKTH-HDEU-8MGF',
  'DM-XE2Q-FTUD-MKTA',
  'DM-DLAE-8MTJ-GPTY',
  'DM-M9A6-6ZUM-VVVQ',
  'DM-NUG7-45QR-80UL',
  'DM-HCM7-7LSW-GLJM',
  'DM-OCIQ-OA7K-S1UU',
  'DM-OPBH-275J-0FYJ',
  'DM-JUU1-F2CS-LKW2',
  'DM-LI7Q-BOBW-4F5P',
  'DM-2O5E-KJ9A-ZJOX',
  'DM-23GH-2PX8-OCIF',
  'DM-Z7XV-E792-XFIM',
  'DM-DFGS-KZA3-UI78',
  'DM-5Y0R-KSXJ-ICEZ',
  'DM-2KGX-A06I-HC0B',
  'DM-MQR8-BBZA-O46H',
  'DM-AQC8-ALEO-AEXK',
  'DM-RO2D-MNWJ-0LO5',
  'DM-I289-E3AH-FEAE',
  'DM-SBOM-0P5A-97R0',
  'DM-EW1O-32EJ-R7IS',
  'DM-JR89-HJBP-5XHI',
  'DM-5OHU-V1BZ-90O0',
  'DM-DFFX-271J-QDMW',
  'DM-5RL6-JNJE-5MPS',
  'DM-YHKY-DGYM-276K',
  'DM-C2JQ-27UP-0CP3',
  'DM-QWM0-TWST-BZH2',
  'DM-VF24-3C2K-KBB8',
  'DM-7MBR-1MVK-0SSM',
  'DM-O9CF-9FO4-AZAO',
  'DM-TVI9-WWMU-L3KC',
  'DM-JNOG-S6NM-AYR2',
  'DM-A0AG-GNTC-UK02',
  'DM-T8H8-326S-A7IM',
  'DM-RRDP-WWYB-IQGU',
  'DM-XAUJ-YO6Y-1UEA',
  'DM-6A89-TQPJ-SIRY',
  'DM-0USF-UNWD-8VRJ',
  'DM-X9NU-U0UH-QADN',
  'DM-PN5C-9KIE-B6OD',
  'DM-Z2Q7-YEE2-LPTP',
  'DM-NKHE-IO7I-SUO2',
  'DM-SVDP-CZU5-HALK',
  'DM-PFB3-WZTF-4IFD',
  'DM-WM04-BQ8Z-PQF6',
  'DM-5H45-DML7-8TYE',
  'DM-GWMJ-1DHD-T87X',
  'DM-319Z-KMJP-F5TR',
  'DM-34RM-VJSR-NW0J',
  'DM-RN3A-7996-J8WG',
  'DM-KN59-DLF4-OWP2',
  'DM-OMGE-1BW5-3EZC',
  'DM-RW5B-L6QH-A0QL',
  'DM-FICW-CLAA-99KM',
  'DM-8F5E-Y8F1-CN4A',
  'DM-7K21-KWGB-LV90',
  'DM-D516-SEMX-8HU1',
  'DM-AZP8-35A5-GH49',
  'DM-C08Y-UXAA-47C6',
  'DM-ETR2-GCIS-HCR1',
  'DM-UBVS-WV8V-UQY6',
  'DM-79WB-CSET-RGCG',
  'DM-EZSF-HBY1-6Z4L',
  'DM-HCS5-SRZA-CTA6',
  'DM-6XXO-YJT7-31QG',
  'DM-NQ7E-IACY-4ANE',
  'DM-05KH-7YQL-YOHX',
  'DM-YTYW-X1IL-QRFE',
  'DM-R79F-498A-B6DO',
  'DM-SU6U-7IGZ-BMXG',
  'DM-N7F0-R9F8-Y7YE',
  'DM-51L3-15P0-IVSS',
  'DM-SB4O-29AT-Z2KB',
  'DM-68DW-OYVK-LNOP',
  'DM-FYEF-1WBM-SYX5',
  'DM-DS4S-LV81-L4OQ',
  'DM-9HB9-BFVZ-NO59',
  'DM-5F4E-1IUO-84B0',
  'DM-QBPG-ZPEQ-1065',
  'DM-1A05-7RRX-8F3U',
  'DM-S5IP-CRCG-JPC3',
  'DM-9TKS-3VI0-CFB1',
  'DM-TPW1-M3Z1-5LY7',
  'DM-Q1N8-Q0U4-T1EV',
  'DM-X9UN-CXMQ-RZGS',
  'DM-ART8-WMVF-O6Z1',
  'DM-YO6U-T5X1-VSZK',
  'DM-YQYJ-CGK7-GN68',
  'DM-WCXY-EGYL-BMP4',
  'DM-FX9X-6SPV-5YPR',
  'DM-6GCG-4TBD-8EJT',
  'DM-Z4F2-27P4-QKDZ',
  'DM-US51-5ZML-LT8H',
  'DM-Q2LE-8DD3-SQM1',
  'DM-ZGVM-F5TW-MPTC',
  'DM-R4JS-5ZW1-X52I',
  'DM-E9L4-J9MB-GL2E',
  'DM-7BWL-ZIZZ-Y8GL',
  'DM-Z4JO-YZVP-XGS9',
  'DM-QTFN-A6QG-RHMH',
  'DM-84HF-NW8U-4JR6',
  'DM-SVLN-OVMF-G39P',
  'DM-UYX0-MWDP-6B83',
  'DM-9SJ5-SVER-NHAJ',
  'DM-1KYO-3HL0-788H',
  'DM-RG6G-KC5F-QCR8',
  'DM-X2WJ-NX2A-SQ5X',
  'DM-L3T7-HVNN-B4IK',
  'DM-K08J-L71O-EIRP',
  'DM-IMA7-UC3K-99K9',
  'DM-FT8U-2W8O-GN8T',
  'DM-NM0L-P7DE-4ZUV',
  'DM-HQM0-9RB4-YA2S',
  'DM-9JJL-MRH7-GQTZ',
  'DM-916W-XOMB-K6CV',
  'DM-JDGB-VPAB-UW4Q',
  'DM-AYG3-67JM-GMCS',
  'DM-47FE-IFPT-16OU',
  'DM-M6B9-AFPG-NGSM',
  'DM-PFFL-A1O5-FGW3',
  'DM-H5GF-3III-04B1',
  'DM-WGB5-PI27-YDSF',
  'DM-XJ77-G7G9-GAH5',
  'DM-CFO4-4MWM-K94Y',
  'DM-Y5CN-NAFM-H9TC',
  'DM-0Y8A-NZ7V-VS8S',
  'DM-VY3Q-L7GY-25NF',
  'DM-U42B-2REU-KTIY',
  'DM-YCKU-FCJ9-EC6A',
  'DM-TSD1-HA39-A6X9',
  'DM-CUUA-R9XT-LLE4',
  'DM-J7IA-MQUH-HLDE',
  'DM-YKNU-0QM9-FRP5',
  'DM-1LOJ-CVLY-QKXR',
  'DM-MP5Y-WWLC-TZVF',
  'DM-K1KZ-HXE8-QILR',
  'DM-GSFW-TXOI-6Q4H',
  'DM-S80N-84XV-PWO8',
  'DM-CLHS-7A7I-A2DZ',
  'DM-VLPU-43EU-CWEL',
  'DM-K7YW-I10C-LMUL',
  'DM-Z25F-CIN4-9KP9',
  'DM-KR7I-Z0ME-WJ2D',
  'DM-QJFZ-SRXN-CP20',
  'DM-QII4-HDPP-KRWQ',
  'DM-OF23-4DBT-FDIR',
  'DM-NTNP-EPR2-THHU',
  'DM-6O1H-2PXB-GT2R',
  'DM-0SVT-6YP2-76VO',
  'DM-YH28-HI06-743C',
  'DM-9M1J-HU11-CGG7',
  'DM-UE25-LRWI-12GA',
  'DM-Q6G6-A0G5-LIPU',
  'DM-EKR6-WYYN-ELUZ',
  'DM-08BA-D6CP-1SP9',
  'DM-JHV5-KCB1-Z1R9',
  'DM-FE3B-63P5-SO5G',
  'DM-U606-APMJ-KCRZ',
  'DM-OZ6N-NURB-RVTI',
  'DM-TYWV-RFE2-2ZQX',
  'DM-4DIU-CLSP-UINW',
  'DM-LDNQ-7JRJ-6AZ3',
  'DM-G7VL-PMZX-RGIQ',
  'DM-KIQJ-YCBK-SGGV',
  'DM-JJBO-54KA-33TQ',
  'DM-N5NX-ZSR6-H8I4',
  'DM-3DOK-4ILN-3D4R',
  'DM-R9M9-6C9K-ZXVU',
  'DM-DSYE-KPO5-2ZLO',
  'DM-Y1YF-TORR-0RRB',
  'DM-AVPK-Q0VB-CHKI',
  'DM-FAKB-JDDF-YCCC',
  'DM-45VS-XW3T-1W3A',
  'DM-TW7E-8NHA-O6KV',
  'DM-FCSC-7FXN-CG2J',
  'DM-6L25-86IV-BDCU',
  'DM-SQHI-5SGQ-GI9S',
  'DM-MLTK-SK9N-7L9A',
  'DM-7EAS-L787-0S9G',
  'DM-09UB-M1PA-OSES',
  'DM-S8FJ-SPKQ-7DS4',
  'DM-RQ74-SK2U-KWFS',
  'DM-55FI-L0TS-FYJ8',
  'DM-RV3M-T1P7-MI04',
  'DM-HPF5-RDGC-Q96L',
  'DM-T0ME-UU5F-UGNB',
  'DM-O2LG-L0HP-75FF',
  'DM-HIMY-DICX-1NEQ',
  'DM-BOLQ-PMFC-3FVI',
  'DM-WPG1-2LB5-W3VK',
  'DM-83L9-SN1M-GCTO',
  'DM-AHET-DS61-F5E9',
  'DM-WQ7S-O4AP-X0HD',
  'DM-3111-Z39A-Y3GH',
  'DM-DPC6-YLV1-3ZGP',
  'DM-KH1N-WV9W-MPMX',
  'DM-3F3E-MV7P-N3RY',
  'DM-4PN6-Y46A-N0ZI',
  'DM-8KC3-WEV4-1R49',
  'DM-ZE8F-9SW8-BLUX',
  'DM-SJP3-FT64-0FGO',
  'DM-6BO0-J8PZ-WSTM',
  'DM-HP1V-UHR0-IL0X',
  'DM-5PP4-Y7YC-D2YF',
  'DM-V8LH-PLQ4-L807',
  'DM-GP9K-8WUW-60AQ',
  'DM-LWZ2-B42M-TL6X',
  'DM-OMAS-JYJZ-M1M5',
  'DM-ZAFX-2H4K-RBK8',
  'DM-EMWR-SKZD-JS9Y',
  'DM-C15W-5SKS-0OAT',
  'DM-JHB0-6R2V-SC5Z',
  'DM-B9GQ-T9JS-ZWJE',
  'DM-BTBM-TXVH-GZHU',
  'DM-7FS1-B8HE-7QSH',
  'DM-TENL-LPL5-FEEQ',
  'DM-PQU7-V9L6-6HX9',
  'DM-3IJX-M920-HDHD',
  'DM-2APG-FN7M-LQIY',
  'DM-Y70L-FOBL-BML3',
  'DM-375W-YH3D-0R8T',
  'DM-ERIW-PDUH-KPMI',
  'DM-PLE8-NH0Z-H68W',
  'DM-75FS-DGPW-LKSR',
  'DM-BZ8B-XCF3-11O2',
  'DM-DYZS-WUC4-BWMR',
  'DM-XASB-1XVM-377G',
  'DM-MN49-ST9Z-6E17',
  'DM-1WZB-D2OT-HX5Z',
  'DM-S4R6-33R2-9FH3',
  'DM-Z7JK-79FF-11X0',
  'DM-SFKE-3A2E-5OGK',
  'DM-YY3I-XPPN-BNBZ',
  'DM-I7YD-ACBV-G437',
  'DM-36TU-6WDM-ND6L',
  'DM-K7P5-DRLM-43GT',
  'DM-XI6T-9BYL-GU6T',
  'DM-JSJ2-U6Y6-Y4B7',
  'DM-PRZG-QSW2-V6Q3',
  'DM-JFVY-CJPN-J43Q',
  'DM-Z0VQ-RNBX-2V9H',
  'DM-AU7Z-9RZN-L2IR',
  'DM-NBVK-A3Z1-J8EO',
  'DM-5JDJ-NEUF-S18T',
  'DM-3WGV-3VWX-GNTA',
  'DM-MN2V-BUGU-3DLQ',
  'DM-XDPE-680P-7ABH',
  'DM-6V4Q-7KWY-71LQ',
  'DM-ZRLN-XQXD-1VJA',
  'DM-31QS-RMVQ-MFF2',
  'DM-7RVG-4TEA-ML4G',
  'DM-UBPX-GYY3-A3P5',
  'DM-JWEE-BH9U-DN0R',
  'DM-2JVS-ID7W-94MT',
  'DM-DC1M-XRJI-VODD',
  'DM-B8Y0-R6MS-GFFB',
  'DM-J21U-VF2N-HUDX',
  'DM-U076-72WT-SOIY',
  'DM-MXZJ-MWWK-W5UI',
  'DM-KHN8-1AXO-9LQJ',
  'DM-HVQP-EV9W-G620',
  'DM-LODV-FC85-8YYU',
  'DM-W9DQ-PJO0-UCPX',
  'DM-P6PA-EHUD-3PBG',
  'DM-8OXU-03Z0-6M9D',
  'DM-38YJ-TBZS-XODE',
  'DM-YRWX-MPIH-SUPT',
  'DM-HEFX-E1DJ-J9SI',
  'DM-0N1T-4GK1-KBGI',
  'DM-R350-UB9J-QJYK',
  'DM-H1Z0-2RNO-LB4J',
  'DM-TSS7-J32K-EDED',
  'DM-BEV2-76LG-T05Q',
  'DM-S5IA-9E16-KZH6',
  'DM-QIZU-NNI1-JVMJ',
  'DM-ZJN6-NRE7-F2E3',
  'DM-IP9E-861K-ZB7E',
  'DM-K3ZA-A0HD-ZQ1P',
  'DM-VQBU-OYS4-87AL',
  'DM-91PV-SEUR-DVT1',
  'DM-K3EC-8W17-OE0H',
  'DM-H74Y-L4Y8-34IV',
  'DM-53OC-JZ43-JOZI',
  'DM-K5P6-1X1V-DBUO',
  'DM-2QD0-4KPY-CPJ9',
  'DM-ZMR5-VA4N-NTAJ',
  'DM-BWAJ-O03I-5OSL',
  'DM-YDHE-QEFF-43UQ',
  'DM-O3CU-DD31-5QEK',
  'DM-1H80-49XP-XGMT',
  'DM-VPN5-JH5H-TKOE',
  'DM-EHR8-4200-0LJE',
  'DM-DVUF-YY1I-GB86',
  'DM-NS6R-7OGH-4WK7',
  'DM-2T7E-N4ME-WZFJ',
  'DM-JWJK-3DHW-YZHH',
  'DM-PTV5-MBX7-R5SZ',
  'DM-06JY-HRNN-BLGV',
  'DM-PNBS-U22S-0MON',
  'DM-VEOB-09RY-E5WH',
  'DM-RWOR-2I8T-8BHO',
  'DM-QQ8N-5D78-TG41',
  'DM-MZ5P-VGZT-6BXZ',
  'DM-X2IJ-KY0N-W15Y',
  'DM-JT4S-6NZT-NB2Q',
  'DM-X6UG-LXZZ-VWZK',
  'DM-G0A6-2Y49-1QKD',
  'DM-OO0P-HJNN-N3QP',
  'DM-ACYM-MCQV-S0H5',
  'DM-NO1U-EWXZ-240A',
  'DM-N9RI-XETZ-REQM',
  'DM-WMK0-TYO7-LA90',
  'DM-Z7BS-Q359-4TXC',
  'DM-72F0-3T1H-DG38',
  'DM-OO54-PA2O-RO9S',
  'DM-CGS7-4P5I-6BNJ',
  'DM-ESI8-6D2K-80OX',
  'DM-ATHD-4H2D-ZJVN',
  'DM-3SKU-OFUS-R8TJ',
  'DM-93TT-C28M-67MA',
  'DM-FZ9L-47XP-5ZXU',
  'DM-QG9S-S0MF-56FW',
  'DM-49YM-J4IO-8AK3',
  'DM-SLWH-TZE0-PQ8F',
  'DM-GHMG-UD85-JXIF',
  'DM-BT0L-MYSC-FIUT',
  'DM-RG8D-X88P-XU0Y',
  'DM-CILC-TIVT-UQWG',
  'DM-NDJ2-6XLX-WIN8',
  'DM-GUZ0-U12H-ASK9',
  'DM-Q8PD-T6WJ-QMKA',
  'DM-OEM2-TBNH-MHNF',
  'DM-VVU9-PZUB-J8A0',
  'DM-O4WF-OGR6-8LNG',
  'DM-0FOX-NJ2K-FJQZ',
  'DM-2Y7F-MPXE-189D',
  'DM-LUAU-I0Q4-4SR7',
  'DM-RB7X-NISE-6A63',
  'DM-HGNZ-SRDT-0MEB',
  'DM-1Q7J-2CQ1-2JVN',
  'DM-MKQX-M9XB-E135',
  'DM-HDN2-C76L-XD2E',
  'DM-SY5Z-M4B6-H4D1',
  'DM-Y53L-O4QW-T466',
  'DM-BPVW-L064-FBJ6',
  'DM-FBRK-Y0TE-6P3W',
  'DM-R814-T737-0C6Q',
  'DM-WDY3-V73U-9ABF',
  'DM-TJFM-IT3N-7OIZ',
  'DM-QBAU-HBWG-NM9X',
  'DM-HVOX-ZCHD-897S',
  'DM-TW5U-N749-9M6R',
  'DM-866Z-E0LV-TQ0W',
  'DM-4CRL-1XZK-DY12',
  'DM-54WB-DLFJ-W7ZF',
  'DM-252V-KVFB-BQLY',
  'DM-LYXR-0IEN-1WD8',
  'DM-6GJ2-EX7T-S4R4',
  'DM-7DK3-CYHW-HYT1',
  'DM-6UQF-2M71-OR4D',
  'DM-19G5-GCB0-1PLP',
  'DM-ENMZ-OO95-LLB8',
  'DM-0FRK-G76H-K21I',
  'DM-R9TU-9HBA-TNNJ',
  'DM-ZUYE-45Q3-Z9LQ',
  'DM-TD6N-JZNP-1AWB',
  'DM-2W3A-KGE8-UGJW',
  'DM-U09Z-GBLY-X7VK',
  'DM-HIPA-IHRI-Z3G2',
  'DM-7RUJ-G557-Q7ZQ',
  'DM-5JC1-5KHD-G6OQ',
  'DM-D88K-92VL-AYVT',
  'DM-0ID1-15XO-TGE0',
  'DM-GI08-8SAK-X79N',
  'DM-ZFXC-967S-KT6T',
  'DM-04TI-6JAP-9TA3',
  'DM-U5TA-0DQ0-YY0X',
  'DM-MWRO-DYZB-GCXA',
  'DM-2GJ1-C1TC-9ZTL',
  'DM-RK0W-2YXK-FJ6R',
  'DM-1T65-C5MN-GNAZ',
  'DM-HBR3-3LM2-F14W',
  'DM-XE08-4EFW-F0S4',
  'DM-X9TI-WS9X-15LC',
  'DM-Q5YV-CDEZ-MC4G',
  'DM-EIUI-J7HV-8EQL',
  'DM-QY3K-K3MW-FEUG',
  'DM-RAC3-64GL-9OPM',
  'DM-33MD-JQM1-7EN1',
  'DM-ZGOK-MZJL-KSJZ',
  'DM-SK7Y-JZSV-H0ZH',
  'DM-MSHV-QW71-5J8C',
  'DM-JAB7-2UFM-UK54',
  'DM-7KJC-CPA2-T1BT',
  'DM-9VYD-X4C6-3J74',
  'DM-YKE8-QB22-ZF1D',
  'DM-W27Y-S57O-S7UL',
  'DM-1YH7-HKK8-9IO0',
  'DM-BBT8-XQ50-75C1',
  'DM-208J-TF71-XIN5',
  'DM-WBAE-UA1Y-CV9Z',
  'DM-6FT6-GCVQ-LZYW',
  'DM-737B-RSBP-B2UU',
  'DM-NTZO-EI7L-U4KV',
  'DM-XNL7-4IQE-AFM6',
  'DM-5NBM-DOXX-F36Z',
  'DM-UQCX-OG90-FVM9',
  'DM-4AQN-B49U-HPAG',
  'DM-3RLF-GED5-QHDO',
  'DM-7159-4J34-7M24',
  'DM-0NUR-9EOE-TP0L',
  'DM-Q64F-L6ER-LHVW',
  'DM-1TQ0-6WG6-MS1W',
  'DM-1Q5O-J09P-M34W',
  'DM-L5EB-51MO-PCHR',
  'DM-9H4E-2D02-MDFI',
  'DM-5WMW-TK5N-UBB0',
  'DM-01JU-Z6EF-87WU',
  'DM-IK35-TMI0-UM8X',
  'DM-QB73-IJWA-L26Q',
  'DM-GBQD-VF43-GZA9',
  'DM-HN94-QIYJ-I37U',
  'DM-T3GL-Q1PE-EUCP',
  'DM-48HF-MU3G-RRNT',
  'DM-UU3P-SSC4-8Q2Z',
  'DM-3FKC-SOUO-WNVP',
  'DM-VQ5Y-V4DM-VE1I',
  'DM-7T7L-DTYZ-60E9',
  'DM-UBBZ-X0RK-SK5O',
  'DM-6OAA-K6S8-DCPW',
  'DM-4UQM-J7ES-TIJ9',
  'DM-VFYJ-B53K-945O',
  'DM-ZOT2-ILF2-XJU0',
]);
const PREMIUM_STORAGE_KEY = 'dropmail-premium-key';

function isPremiumActive() {
  const stored = localStorage.getItem(PREMIUM_STORAGE_KEY);
  return !!(stored && PREMIUM_KEYS.has(stored));
}

function activatePremium() {
  const input = document.getElementById('prem-key-input');
  if (!input) return;
  const key = input.value.trim().toUpperCase();
  if (!key) { showToast('Please enter a premium key', true); return; }
  if (PREMIUM_KEYS.has(key)) {
    localStorage.setItem(PREMIUM_STORAGE_KEY, key);
    applyPremiumUI(true);
    showToast('\u2B50 Premium activated \u2014 unlimited emails!');
    input.value = '';
    enableGenerateButtons();
    // If we were rate-limited, generate now
    const addrEl = document.getElementById('email-addr');
    if (addrEl && (addrEl.textContent === 'limit reached' || addrEl.textContent === '\u2014')) {
      generateEmail();
    }
  } else {
    showToast('Invalid key \u2014 buy one at +923329439821', true);
    input.style.borderColor = 'var(--c-red)';
    setTimeout(() => { input.style.borderColor = ''; }, 1500);
  }
}

function revokePremium() {
  localStorage.removeItem(PREMIUM_STORAGE_KEY);
  applyPremiumUI(false);
  showToast('Premium deactivated');
  checkLimitThenGenerate();
}

function applyPremiumUI(active) {
  const freeRow   = document.getElementById('prem-free-row');
  const activeRow = document.getElementById('prem-active-row');
  const bar       = document.getElementById('premium-bar');
  const limitEl   = document.getElementById('limit-counter');
  if (active) {
    if (freeRow)   freeRow.style.display   = 'none';
    if (activeRow) activeRow.style.display = 'flex';
    if (bar)       bar.classList.add('is-active');
    if (limitEl)   limitEl.innerHTML = '<span style="color:var(--c-amber);font-family:var(--ff-mono);font-size:.68rem;letter-spacing:.06em">\u2605 Premium \u00B7 Unlimited</span>';
  } else {
    if (freeRow)   freeRow.style.display   = 'block';
    if (activeRow) activeRow.style.display = 'none';
    if (bar)       bar.classList.remove('is-active');
  }
}

function enableGenerateButtons() {
  ['hero-gen-btn'].forEach(id => {
    const btn = document.getElementById(id);
    if (btn) { btn.disabled = false; btn.style.opacity = ''; btn.style.pointerEvents = ''; }
  });
  document.querySelectorAll('.eact-btn').forEach(btn => {
    btn.disabled = false; btn.style.opacity = ''; btn.style.pointerEvents = '';
  });
}

function initPremium() {
  if (isPremiumActive()) applyPremiumUI(true);
  const input = document.getElementById('prem-key-input');
  if (input) input.addEventListener('keydown', e => { if (e.key === 'Enter') activatePremium(); });
}


// API calls hit our Vercel proxy - key never in browser
// POST /api/generate     -> Axilon (rate limited: 5/day per IP)
// GET  /api/inbox?email= -> Axilon inbox
// GET  /api/limit        -> check remaining uses

let currentEmail  = null;
let autoTimer     = null;
let expiryTimer   = null;
let expiryMax     = 600;
let expirySecs    = 600;
let seenIds       = new Set();
let totalReceived = 0;

document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initTheme();
  initCursor();
  initNoise();
  initClock();
  initNavbar();
  initSmoothScroll();
  initReveal();
  initParticles();
  initTerminal();
  initModals();
  initFooterYear();
  initPremium();
  checkLimitThenGenerate();
});

// ================================================================
//  RATE LIMIT CHECK + UI
// ================================================================

async function checkLimitThenGenerate() {
  if (isPremiumActive()) { generateEmail(); return; }
  try {
    const res  = await fetch('/api/limit');
    const data = await res.json();
    updateLimitUI(data);
    if (data.blocked) {
      showRateLimitWall(data.resetIn);
      return;
    }
  } catch (_) {
    // KV unavailable - proceed anyway
  }
  generateEmail();
}

function updateLimitUI(data) {
  if (isPremiumActive()) return;
  const el = document.getElementById('limit-counter');
  if (!el) return;
  const { remaining, limit, blocked, resetIn } = data;
  if (blocked) {
    el.innerHTML = '<span class="limit-blocked">0 / ' + limit + ' used &mdash; resets in ' + resetIn + '</span>';
  } else {
    const pct   = (remaining / limit) * 100;
    const color = remaining > 2 ? 'var(--c-teal)' : remaining > 0 ? 'var(--c-amber)' : 'var(--c-red)';
    el.innerHTML =
      '<span class="limit-label">Emails today</span>' +
      '<span class="limit-track"><span class="limit-fill" style="width:' + pct + '%;background:' + color + '"></span></span>' +
      '<span class="limit-num" style="color:' + color + '">' + remaining + ' / ' + limit + '</span>';
  }
}

function showRateLimitWall(resetIn) {
  const addrEl = document.getElementById('email-addr');
  const statusLbl = document.getElementById('status-label');
  const statusDot = document.getElementById('status-dot');

  if (addrEl)    { addrEl.className = 'ead-value'; addrEl.textContent = 'limit reached'; addrEl.style.color = 'var(--c-red)'; }
  if (statusLbl) { statusLbl.textContent = 'blocked'; statusLbl.style.color = 'var(--c-red)'; }
  if (statusDot) statusDot.className = 'avail-dot offline';

  // Disable generate buttons
  ['hero-gen-btn'].forEach(id => {
    const btn = document.getElementById(id);
    if (btn) { btn.disabled = true; btn.style.opacity = '.4'; btn.style.pointerEvents = 'none'; }
  });
  document.querySelectorAll('.eact-btn').forEach(btn => {
    if (btn.getAttribute('onclick') === 'generateEmail()') {
      btn.disabled = true; btn.style.opacity = '.4'; btn.style.pointerEvents = 'none';
    }
  });

  // Show wall in inbox
  const list = document.getElementById('inbox-list');
  if (list) {
    list.innerHTML = '';
    const wall = document.createElement('div');
    wall.className = 'inbox-empty';
    wall.innerHTML =
      '<svg width="52" height="52" viewBox="0 0 52 52" fill="none">' +
        '<circle cx="26" cy="26" r="22" stroke="var(--c-red)" stroke-width="1.5" opacity=".4"/>' +
        '<path d="M20 20l12 12M32 20L20 32" stroke="var(--c-red)" stroke-width="1.5" stroke-linecap="round"/>' +
      '</svg>' +
      '<p class="inbox-empty-title" style="color:var(--c-red)">Daily limit reached</p>' +
      '<p class="inbox-empty-sub">You\'ve used all 5 free emails for today.<br>' +
      'Come back in <strong style="color:var(--c-text)">' + (resetIn || 'a few hours') + '</strong>.</p>';
    list.appendChild(wall);
  }

  // Update expiry timer to show blocked
  const fill = document.getElementById('timer-fill');
  const val  = document.getElementById('timer-val');
  if (fill) { fill.style.width = '0%'; fill.style.background = 'var(--c-red)'; }
  if (val)  { val.textContent = 'blocked'; val.style.color = 'var(--c-red)'; }

  showToast('Daily limit reached — resets in ' + (resetIn || 'a few hours'), true);
  clearInterval(autoTimer);
  clearInterval(expiryTimer);
}

// ================================================================
//  LOADER
// ================================================================
function initLoader() {
  const loader = document.getElementById('loader');
  const bar    = document.getElementById('ldr-bar');
  const status = document.getElementById('ldr-status');
  if (!loader) return;

  const STEPS = [
    { pct: 15,  msg: 'booting system'     },
    { pct: 35,  msg: 'loading assets'     },
    { pct: 55,  msg: 'connecting to api'  },
    { pct: 75,  msg: 'checking limits'    },
    { pct: 95,  msg: 'generating address' },
    { pct: 100, msg: 'ready'              },
  ];

  let step = 0;
  const tick = () => {
    if (step >= STEPS.length) { setTimeout(() => loader.classList.add('out'), 260); return; }
    const { pct, msg } = STEPS[step++];
    if (bar)    bar.style.width    = pct + '%';
    if (status) status.textContent = msg;
    setTimeout(tick, step < STEPS.length ? 220 : 400);
  };
  setTimeout(tick, 200);
  window.addEventListener('load', () => setTimeout(() => loader.classList.add('out'), 600));
}

// ================================================================
//  THEME
// ================================================================
function initTheme() {
  const btn  = document.getElementById('theme-btn');
  const root = document.documentElement;
  const stored = localStorage.getItem('co3er-theme');
  const system = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  root.dataset.theme = stored || system;
  btn && btn.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    localStorage.setItem('co3er-theme', next);
    window.dispatchEvent(new CustomEvent('co3er:theme', { detail: next }));
  });
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
    if (!localStorage.getItem('co3er-theme')) root.dataset.theme = e.matches ? 'dark' : 'light';
  });
}

// ================================================================
//  CURSOR
// ================================================================
function initCursor() {
  if (window.matchMedia('(hover: none)').matches) return;
  const dot   = document.getElementById('cur-dot');
  const trail = document.getElementById('cur-trail');
  if (!dot || !trail) return;

  const TRAIL_LEN = 8;
  const points    = [];
  for (let i = 0; i < TRAIL_LEN; i++) {
    const pt = document.createElement('div');
    pt.className = 'trail-pt';
    pt.style.cssText = 'transform:scale(' + (1 - i * 0.09) + ');opacity:0;';
    trail.appendChild(pt);
    points.push({ x: -100, y: -100, el: pt });
  }

  let mx = -100, my = -100, rafId = null;
  const lerpFactors = points.map((_, i) => 0.22 - i * 0.018);
  const lerp = (a, b, t) => a + (b - a) * t;

  function animateTrail() {
    points[0].x = lerp(points[0].x, mx, lerpFactors[0]);
    points[0].y = lerp(points[0].y, my, lerpFactors[0]);
    for (let i = 1; i < points.length; i++) {
      points[i].x = lerp(points[i].x, points[i-1].x, lerpFactors[i]);
      points[i].y = lerp(points[i].y, points[i-1].y, lerpFactors[i]);
    }
    points.forEach((p, i) => {
      p.el.style.left    = p.x + 'px';
      p.el.style.top     = p.y + 'px';
      p.el.style.opacity = String((1 - i / TRAIL_LEN) * 0.55);
    });
    rafId = requestAnimationFrame(animateTrail);
  }

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.left = mx + 'px'; dot.style.top = my + 'px';
    if (!rafId) animateTrail();
  });
  document.addEventListener('mouseleave', () => {
    cancelAnimationFrame(rafId); rafId = null;
    points.forEach(p => { p.el.style.opacity = '0'; });
  });

  document.querySelectorAll('a,button,input,textarea,select,.feat-card,.email-item,.faq-q,.step').forEach(el => {
    el.addEventListener('mouseenter', () => dot.classList.add('big'));
    el.addEventListener('mouseleave', () => dot.classList.remove('big'));
  });
}

// ================================================================
//  NOISE
// ================================================================
function initNoise() {
  const canvas = document.getElementById('c-noise');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, rafId;

  function resize() {
    W = canvas.width  = Math.ceil(window.innerWidth  / 2);
    H = canvas.height = Math.ceil(window.innerHeight / 2);
    canvas.style.width  = window.innerWidth  + 'px';
    canvas.style.height = window.innerHeight + 'px';
  }
  function draw() {
    const d = ctx.createImageData(W, H);
    const b = d.data;
    for (let i = 0; i < b.length; i += 4) {
      const v = Math.random() * 255 | 0;
      b[i] = b[i+1] = b[i+2] = v; b[i+3] = 22;
    }
    ctx.putImageData(d, 0, 0);
    rafId = requestAnimationFrame(draw);
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { cancelAnimationFrame(rafId); rafId = null; }
    else if (!rafId) draw();
  });
  window.addEventListener('resize', resize, { passive: true });
  resize(); draw();
}

// ================================================================
//  CLOCK
// ================================================================
function initClock() {
  const el = document.getElementById('clk-time');
  if (!el) return;
  const tick = () => {
    const now = new Date(), pad = n => String(n).padStart(2,'0');
    el.textContent = pad(now.getHours()) + ':' + pad(now.getMinutes()) + ':' + pad(now.getSeconds());
  };
  tick(); setInterval(tick, 1000);
}

// ================================================================
//  NAVBAR
// ================================================================
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const ham    = document.getElementById('nav-ham');
  const drawer = document.getElementById('nav-drawer');
  const links  = document.getElementById('nav-links');
  if (!navbar) return;

  const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 50);
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  ham && ham.addEventListener('click', () => {
    const open = drawer.classList.toggle('open');
    ham.classList.toggle('open', open);
    ham.setAttribute('aria-expanded', String(open));
    drawer.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  });
  drawer && drawer.querySelectorAll('.drawer-a').forEach(a => {
    a.addEventListener('click', () => {
      drawer.classList.remove('open'); ham && ham.classList.remove('open');
      ham && ham.setAttribute('aria-expanded','false');
      drawer.setAttribute('aria-hidden','true');
      document.body.style.overflow = '';
    });
  });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    drawer && drawer.classList.remove('open');
    ham && ham.classList.remove('open');
    ham && ham.setAttribute('aria-expanded','false');
    drawer && drawer.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
    closeAllModals();
  });

  const sections = document.querySelectorAll('section[id]');
  const linkMap  = {};
  links && links.querySelectorAll('.nav-a[href^="#"]').forEach(l => {
    linkMap[l.getAttribute('href').slice(1)] = l;
  });
  const sectionObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      Object.values(linkMap).forEach(l => l.classList.remove('act'));
      if (linkMap[e.target.id]) linkMap[e.target.id].classList.add('act');
    });
  }, { rootMargin: '-38% 0px -38% 0px', threshold: 0 });
  sections.forEach(s => sectionObs.observe(s));
}

// ================================================================
//  SMOOTH SCROLL
// ================================================================
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      const target = document.querySelector(id);
      if (!target || id === '#') return;
      e.preventDefault();
      const navH = (document.getElementById('navbar') || { offsetHeight: 74 }).offsetHeight;
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - navH, behavior: 'smooth' });
      history.pushState(null, '', id);
    });
  });
}

// ================================================================
//  REVEAL
// ================================================================
function initReveal() { observeReveal(document.querySelectorAll('[data-r]'), true); }

function observeReveal(els, stagger) {
  if (!els.length) return;
  if (stagger) {
    const parents = new Map();
    els.forEach(el => {
      const p = el.parentElement;
      if (!parents.has(p)) parents.set(p, []);
      parents.get(p).push(el);
    });
    parents.forEach(children => children.forEach((el, i) => { el.style.transitionDelay = (i * 80) + 'ms'; }));
  }
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (!e.isIntersecting) return; e.target.classList.add('vis'); obs.unobserve(e.target); });
  }, { threshold: 0.10 });
  els.forEach(el => obs.observe(el));
}

// ================================================================
//  PARTICLES
// ================================================================
function initParticles() {
  const canvas = document.getElementById('c-hero');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, pts = [], rafId = null;
  const PC = 80, CD = 100, MOUSE = { x: -999, y: -999 };

  const getAccent = () => getComputedStyle(document.documentElement).getPropertyValue('--c-teal').trim() || '#14dca0';
  const resize = () => { W = canvas.width = canvas.offsetWidth; H = canvas.height = canvas.offsetHeight; };

  class Dot {
    constructor(r) { this.init(r); }
    init(r) {
      this.x = Math.random()*W; this.y = r ? Math.random()*H : H+8;
      this.vx = (Math.random()-.5)*.20; this.vy = -(Math.random()*.28+.06);
      this.r = Math.random()*1.3+.3; this.a = 0; this.maxA = Math.random()*.30+.06;
    }
    update() {
      const dx=this.x-MOUSE.x, dy=this.y-MOUSE.y, d=Math.hypot(dx,dy);
      if (d<120) { const f=(120-d)/120*.4; this.vx+=(dx/d)*f; this.vy+=(dy/d)*f; }
      this.vx*=.99; this.vy*=.99; this.x+=this.vx; this.y+=this.vy;
      this.a=Math.min(this.a+.003,this.maxA);
      if (this.y<-12||this.x<-20||this.x>W+20) this.init(false);
    }
    draw(accent) {
      ctx.globalAlpha=this.a; ctx.beginPath(); ctx.arc(this.x,this.y,this.r,0,Math.PI*2);
      ctx.fillStyle=accent; ctx.fill();
    }
  }

  function frame() {
    ctx.clearRect(0,0,W,H); ctx.globalAlpha=1;
    const accent = getAccent();
    for (let i=0;i<pts.length;i++) for (let j=i+1;j<pts.length;j++) {
      const dx=pts[i].x-pts[j].x, dy=pts[i].y-pts[j].y, d=Math.hypot(dx,dy);
      if (d<CD) {
        ctx.globalAlpha=(1-d/CD)*.055; ctx.strokeStyle=accent; ctx.lineWidth=.7;
        ctx.beginPath(); ctx.moveTo(pts[i].x,pts[i].y); ctx.lineTo(pts[j].x,pts[j].y); ctx.stroke();
      }
    }
    pts.forEach(p => { p.update(); p.draw(accent); });
    rafId = requestAnimationFrame(frame);
  }

  const heroEl = document.getElementById('home');
  if (heroEl) {
    heroEl.addEventListener('mousemove', e => { const r=canvas.getBoundingClientRect(); MOUSE.x=e.clientX-r.left; MOUSE.y=e.clientY-r.top; });
    heroEl.addEventListener('mouseleave', () => { MOUSE.x=MOUSE.y=-999; });
  }
  const visObs = new IntersectionObserver(([e]) => {
    if (e.isIntersecting) { if (!rafId) frame(); } else { cancelAnimationFrame(rafId); rafId=null; }
  });
  if (heroEl) visObs.observe(heroEl);
  window.addEventListener('resize', resize, { passive:true });
  resize(); pts = Array.from({length:PC}, () => new Dot(true)); frame();
}

// ================================================================
//  TERMINAL
// ================================================================
function initTerminal() {
  const body = document.getElementById('term-body');
  if (!body) return;

  const LINES = [
    { type:'cmd',  text:'$ dropmail --init' },
    { type:'ok',   text:'Proxy API connected' },
    { type:'ok',   text:'Auth: server-side only (hidden)' },
    { type:'cmd',  text:'$ GET /api/limit' },
    { type:'out',  text:'{ "remaining": 4, "limit": 5 }' },
    { type:'cmd',  text:'$ POST /api/generate' },
    { type:'out',  text:'{ "email": "user@axilon.app",' },
    { type:'out',  text:'  "expires_in": 600 }' },
    { type:'info', text:'Rate limit: 5 emails / 24h / IP' },
    { type:'ok',   text:'API key: hidden in env vars' },
    { type:'cmd',  text:'$ GET /api/inbox?email=...' },
    { type:'out',  text:'{ "emails": [] }' },
    { type:'ok',   text:'Auto-refresh: 8s intervals' },
    { type:'cmd',  text:'$ status' },
    { type:'ok',   text:'Secure. Zero trace. Ready.' },
  ];

  const CLASS_MAP = { cmd:'tl-cmd', out:'tl-out', ok:'tl-ok', info:'tl-info', err:'tl-err' };
  let lineIdx=0, charIdx=0, started=false;

  function typeNextChar() {
    if (lineIdx>=LINES.length) {
      setTimeout(()=>{ body.innerHTML=''; lineIdx=charIdx=0; typeNextChar(); }, 4000); return;
    }
    const {type, text}=LINES[lineIdx];
    let lineEl=body.querySelector('.term-line[data-li="'+lineIdx+'"]');
    if (!lineEl) {
      lineEl=document.createElement('span');
      lineEl.className='term-line '+(CLASS_MAP[type]||'');
      lineEl.setAttribute('data-li',lineIdx);
      body.appendChild(lineEl);
    }
    body.querySelectorAll('.term-cursor').forEach(c=>c.remove());
    if (charIdx<text.length) {
      lineEl.textContent+=text[charIdx++];
      const c=document.createElement('span'); c.className='term-cursor'; lineEl.appendChild(c);
      setTimeout(typeNextChar, (type==='cmd'?65:22)+Math.random()*30);
    } else {
      lineEl.textContent=text; lineIdx++; charIdx=0;
      const c=document.createElement('span'); c.className='term-cursor'; body.appendChild(c);
      setTimeout(typeNextChar, type==='cmd'?380:80);
    }
    body.scrollTop=body.scrollHeight;
  }

  const section=document.getElementById('how');
  if (!section) { typeNextChar(); return; }
  new IntersectionObserver(([e])=>{
    if (e.isIntersecting&&!started) { started=true; setTimeout(typeNextChar,500); }
  }, {threshold:.2}).observe(section);
}

// ================================================================
//  MODALS
// ================================================================
function initModals() {
  document.getElementById('msg-close') && document.getElementById('msg-close').addEventListener('click', () => closeModal('msg-overlay'));
  document.getElementById('qr-close')  && document.getElementById('qr-close').addEventListener('click',  () => closeModal('qr-overlay'));
  ['msg-overlay','qr-overlay'].forEach(id => {
    const el = document.getElementById(id);
    el && el.addEventListener('click', e => { if (e.target===el) closeModal(id); });
  });
}
function openModal(id)    { const el=document.getElementById(id); if(el){el.classList.add('open');document.body.style.overflow='hidden';} }
function closeModal(id)   { const el=document.getElementById(id); if(el){el.classList.remove('open');document.body.style.overflow='';} }
function closeAllModals() { ['msg-overlay','qr-overlay'].forEach(closeModal); }

// ================================================================
//  FOOTER YEAR
// ================================================================
function initFooterYear() {
  const el=document.getElementById('ft-year');
  if (el) el.textContent=new Date().getFullYear();
}

// ================================================================
//  AXILON API — via Vercel proxy
// ================================================================

async function generateEmail() {
  const addrEl    = document.getElementById('email-addr');
  const statusLbl = document.getElementById('status-label');
  const statusDot = document.getElementById('status-dot');

  if (addrEl)    { addrEl.className='ead-value loading'; addrEl.textContent='generating...'; addrEl.style.color=''; }
  if (statusLbl) { statusLbl.textContent='generating...'; statusLbl.style.color=''; }
  if (statusDot) statusDot.className='avail-dot offline';

  clearInterval(autoTimer); clearInterval(expiryTimer);
  seenIds.clear(); resetInbox();

  try {
    const res = await fetch('/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({}),
    });

    // Handle rate limit response
    if (res.status === 429) {
      if (isPremiumActive()) {
        showToast('Server rate limit hit \u2014 try again shortly', true);
        return;
      }
      const data = await res.json();
      showRateLimitWall(data.resetIn);
      // Refresh the counter UI
      updateLimitUI({ limit: data.limit, used: data.limit, remaining: 0, blocked: true, resetIn: data.resetIn });
      return;
    }

    if (!res.ok) { const t=await res.text(); throw new Error('HTTP ' + res.status + ': ' + t.slice(0,200)); }

    const data = await res.json();

    currentEmail = data.email || data.address || data.mailbox || (data.data && data.data.email) || null;
    if (!currentEmail) throw new Error('No email in response: ' + JSON.stringify(data));

    if (addrEl)    { addrEl.className='ead-value'; addrEl.textContent=currentEmail; }
    if (statusLbl) statusLbl.textContent='active';
    if (statusDot) statusDot.className='avail-dot';

    const hudEl = document.getElementById('hud-api-status');
    if (hudEl) hudEl.textContent='proxy \u00B7 secure';

    // Update limit counter after successful generation
    try {
      const limitRes = await fetch('/api/limit');
      if (limitRes.ok) updateLimitUI(await limitRes.json());
    } catch (_) {}

    expiryMax = expirySecs = data.expires_in || data.ttl || 600;
    startExpiry();
    startAutoRefresh();
    showToast('New address generated \u2713');

  } catch (err) {
    console.error('[DropMail] generate failed:', err);
    if (addrEl)    { addrEl.className='ead-value'; addrEl.textContent='Error \u2014 check console'; }
    if (statusLbl) { statusLbl.textContent='error'; }
    if (statusDot) statusDot.className='avail-dot offline';
    showToast(err.message.slice(0,80), true);
  }
}

async function fetchInbox() {
  if (!currentEmail) return;
  setRefreshSpinner(true);
  try {
    const res = await fetch('/api/inbox?email=' + encodeURIComponent(currentEmail), { cache: 'no-store' });
    if (!res.ok) { const t=await res.text(); throw new Error('HTTP ' + res.status + ': ' + t.slice(0,200)); }
    const raw = await res.json();
    // Handle every known Axilon response shape
    let emails = [];
    if (Array.isArray(raw))                          emails = raw;
    else if (Array.isArray(raw.emails))              emails = raw.emails;
    else if (Array.isArray(raw.messages))            emails = raw.messages;
    else if (Array.isArray(raw.data))                emails = raw.data;
    else if (raw.data && Array.isArray(raw.data.emails))   emails = raw.data.emails;
    else if (raw.data && Array.isArray(raw.data.messages)) emails = raw.data.messages;
    else {
      const arrKey = Object.keys(raw).find(k => Array.isArray(raw[k]));
      if (arrKey) emails = raw[arrKey];
    }
    renderInbox(emails);
  } catch (err) {
    console.error('[DropMail] inbox failed:', err);
    showToast('Refresh failed: ' + err.message.slice(0,60), true);
  } finally {
    setRefreshSpinner(false);
  }
}

function renderInbox(emails) {
  const list  = document.getElementById('inbox-list');
  const badge = document.getElementById('inbox-badge');
  const hudCt = document.getElementById('hud-email-count');
  const stat  = document.getElementById('stat-received');

  if (badge) badge.textContent = emails.length;
  totalReceived = Math.max(totalReceived, emails.length);
  if (hudCt) hudCt.textContent = totalReceived;
  if (stat)  stat.textContent  = totalReceived + '+';

  if (!emails.length) { list.innerHTML=''; list.appendChild(makeEmptyState()); return; }

  const newIds = new Set(emails.map(e => String(e.id||e._id||e.message_id||e.uid||JSON.stringify(e))));
  const unchanged = seenIds.size===newIds.size && Array.from(newIds).every(id=>seenIds.has(id));
  if (unchanged) return;

  const isFirst = seenIds.size===0;
  if (!isFirst && newIds.size>seenIds.size) showToast('\uD83D\uDCEC New email received!');
  seenIds = newIds;

  list.innerHTML='';
  emails.forEach(msg => {
    const from    = msg.from||msg.sender||msg.from_address||msg.from_email||'(unknown)';
    const subject = msg.subject||msg.title||'(no subject)';
    const time    = msg.date||msg.received_at||msg.created_at||msg.timestamp||'';
    const unread  = msg.read===false||msg.seen===false||msg.unread===true;

    const item = document.createElement('div');
    item.className = 'email-item' + (unread?' unread':'');
    item.innerHTML =
      '<span class="ei-from">'+esc(from)+'</span>' +
      '<span class="ei-time">'+fmtTime(time)+'</span>' +
      '<span class="ei-subject">'+esc(subject)+'</span>' +
      (unread ? '<span class="ei-unread-dot"></span>' : '');
    item.addEventListener('click', () => openMessage(msg));
    item.addEventListener('mouseenter', () => { const d=document.getElementById('cur-dot'); if(d) d.classList.add('big'); });
    item.addEventListener('mouseleave',  () => { const d=document.getElementById('cur-dot'); if(d) d.classList.remove('big'); });
    list.appendChild(item);
  });
}

function openMessage(msg) {
  const subjectEl = document.getElementById('msg-subject');
  const metaEl    = document.getElementById('msg-meta');
  const bodyEl    = document.getElementById('msg-body');
  if (subjectEl) subjectEl.textContent = msg.subject||msg.title||'(no subject)';
  if (metaEl) metaEl.innerHTML =
    'From: <span>'+esc(msg.from||msg.sender||'')+'</span><br>' +
    'To: <span>'+esc(msg.to||msg.to_address||currentEmail||'')+'</span><br>' +
    'Date: <span>'+fmtTime(msg.date||msg.received_at||'')+'</span>';
  if (bodyEl) {
    const html = msg.html||msg.body_html||msg.html_body||msg.htmlBody;
    const text = msg.text||msg.body||msg.body_text||msg.textBody||msg.content||'';
    if (html) {
      bodyEl.innerHTML='<iframe sandbox="allow-same-origin" id="msg-frame"></iframe>';
      const f=document.getElementById('msg-frame');
      f.contentDocument.open(); f.contentDocument.write(html); f.contentDocument.close();
    } else {
      bodyEl.innerHTML='<pre>'+esc(text||'(empty message)')+'</pre>';
    }
  }
  openModal('msg-overlay');
}

function copyEmail() {
  if (!currentEmail) return showToast('No email yet', true);
  navigator.clipboard.writeText(currentEmail)
    .then(() => showToast('Copied to clipboard \u2713'))
    .catch(() => {
      const ta=document.createElement('textarea'); ta.value=currentEmail;
      document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove();
      showToast('Copied \u2713');
    });
}

function showQR() {
  if (!currentEmail) return showToast('No email yet', true);
  const img=document.getElementById('qr-img');
  const lbl=document.getElementById('qr-label');
  if (img) img.src='https://api.qrserver.com/v1/create-qr-code/?size=200x200&data='+encodeURIComponent(currentEmail)+'&bgcolor=141418&color=14dca0&margin=10';
  if (lbl) lbl.textContent=currentEmail;
  openModal('qr-overlay');
}

function startExpiry() {
  clearInterval(expiryTimer); updateTimerUI();
  expiryTimer=setInterval(()=>{
    expirySecs--; updateTimerUI();
    if (expirySecs<=0) {
      clearInterval(expiryTimer); clearInterval(autoTimer);
      showToast('Address expired \u2014 regenerating...', true);
      setTimeout(generateEmail, 1500);
    }
  }, 1000);
}

function updateTimerUI() {
  const pct  = Math.max(0,(expirySecs/expiryMax)*100);
  const fill = document.getElementById('timer-fill');
  const val  = document.getElementById('timer-val');
  if (fill) { fill.style.width=pct+'%'; fill.style.background=pct>50?'var(--c-teal)':pct>20?'var(--c-amber)':'var(--c-red)'; }
  if (val)  { const m=Math.floor(expirySecs/60),s=expirySecs%60; val.textContent=m+':'+(s<10?'0':'')+s; val.style.color=pct>20?'var(--c-teal)':'var(--c-red)'; }
}

function startAutoRefresh() { clearInterval(autoTimer); fetchInbox(); autoTimer=setInterval(fetchInbox,8000); }

function setRefreshSpinner(on) {
  const btn=document.getElementById('inbox-refresh-btn');
  if (btn) btn.classList.toggle('spinning',on);
  const ri=document.getElementById('inbox-refresh-icon');
  if (ri) ri.style.animation=on?'spin .8s linear infinite':'';
}

function resetInbox() {
  const list=document.getElementById('inbox-list'), badge=document.getElementById('inbox-badge');
  if (list)  { list.innerHTML=''; list.appendChild(makeEmptyState()); }
  if (badge) badge.textContent='0';
  seenIds.clear();
}

function makeEmptyState() {
  const el=document.createElement('div'); el.className='inbox-empty';
  el.innerHTML=
    '<svg width="52" height="52" viewBox="0 0 52 52" fill="none">' +
      '<rect x="6" y="12" width="40" height="30" rx="5" stroke="var(--c-border2)" stroke-width="1.5"/>' +
      '<path d="M6 18l20 13 20-13" stroke="var(--c-border2)" stroke-width="1.5" stroke-linecap="round"/>' +
    '</svg>' +
    '<p class="inbox-empty-title">Inbox is empty</p>' +
    '<p class="inbox-empty-sub">Emails sent to your address appear here automatically.</p>';
  return el;
}

let _toastTimer=null;
function showToast(msg,isErr) {
  const el=document.getElementById('toast'); if (!el) return;
  clearTimeout(_toastTimer); el.classList.remove('show','is-err'); void el.offsetWidth;
  el.textContent=msg; if (isErr) el.classList.add('is-err');
  requestAnimationFrame(()=>requestAnimationFrame(()=>el.classList.add('show')));
  _toastTimer=setTimeout(()=>el.classList.remove('show'),4000);
}

function esc(v) {
  return String(v==null?'':v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
}

function fmtTime(raw) {
  if (!raw) return '';
  try {
    const d=new Date(typeof raw==='number'?raw*1000:raw);
    if (isNaN(d)) return String(raw);
    const diff=Date.now()-d;
    if (diff<60000)    return 'just now';
    if (diff<3600000)  return Math.floor(diff/60000)+'m ago';
    if (diff<86400000) return Math.floor(diff/3600000)+'h ago';
    return d.toLocaleDateString();
  } catch(_) { return String(raw); }
}

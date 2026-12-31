const SHEET_MEMBERS = [
  { name: "Trình Nguyễn Tuấn Thành", birthday: "", gender: "Nam", ada: "", sponsor: "Nguyễn Thị Mỹ Huyền", title: "Gold Producer", portrait: "https://scontent.fsgn5-21.fna.fbcdn.net/v/t39.30808-1/772792825_1505407901269290_5765306365547188968_n.jpg?stp=dst-jpg_tt6\u0026cstp=mx960x957\u0026ctp=s200x200\u0026_nc_cat=111\u0026_nc_map=urlgen_bucketless\u0026ccb=1-7\u0026_nc_sid=e99d92\u0026_nc_eui2=AeHgHbEty3zQxbWbGADBGA9n8E6U1M_z53bwTpTUz_Pndq8Gc5ACsK6fk7-RxMYLkpN6dFm3FeDnVam34JnudQqG\u0026_nc_ohc=BJNd_y_XND4Q7kNvwFWVZit\u0026_nc_oc=Adrt56Gbosikq3tMFFVmmd8CJlq0fdwz5VV3YQaeb6tqTet90YiewqAJRU6mMWVSqNw\u0026_nc_zt=24\u0026_nc_ht=scontent.fsgn5-21.fna\u0026_nc_gid=1cZxRTDUsuwuKs0-Us-Vlg\u0026_nc_ss=7b3a8\u0026oh=00_AQW9hKdg_DJBmdTCUQQm2rXgw8I-mWOGd2unKk1iYGWcJw\u0026oe=6B3520FA", slogan: "Biến không thành có, biến khó thành dễ\nBiến cái không thể thành cái có thể" },
  { name: "Nguyễn Hoàng Hiệp", birthday: "", gender: "Nam", ada: "", sponsor: "Trình Nguyễn Tuấn Thành", title: "Gold Producer", portrait: "https://scontent.fsgn5-9.fna.fbcdn.net/v/t39.30808-1/934713115_4172300376396238_8800361682804500015_n.jpg?stp=dst-jpg_tt6\u0026cstp=mx960x960\u0026ctp=s200x200\u0026_nc_cat=108\u0026_nc_map=urlgen_bucketless\u0026ccb=1-7\u0026_nc_sid=e99d92\u0026_nc_eui2=AeE1Co476fcKIVWN4MruK6gVWeGI1CEjncBZ4YjUISOdwC6h3Rbiku_zSs7AJdeVFb9f7rSXuNs6AmKQtSMsxmnQ\u0026_nc_ohc=hrOVnKikPYAQ7kNvwGjiAWU\u0026_nc_oc=AdqtSnlIzzddqs4MTgmfmGoCto-Wh4eg5wN5xVSUFXsYi8ybDhxrh8pCAHn8DeZtUYQ\u0026_nc_zt=24\u0026_nc_ht=scontent.fsgn5-9.fna\u0026_nc_gid=31Up9lGwjrVirMnKWiExHw\u0026_nc_ss=7b3a8\u0026oh=00_AQXtkkBk1vAKhKX7-aThXGeOnylIVy3F7vdFQ6nPuSR3Tg\u0026oe=6B354215", slogan: "Thứ gì không giết chết được bạn, sẽ khiến bạn mạnh mẽ thêm nhiều lần" },
  { name: "Nguyễn Lưu Hoàng Bảo", birthday: "", gender: "Nam", ada: "", sponsor: "Nguyễn Hoàng Hiệp", title: "Bronze 18%", portrait: "https://scontent.fsgn5-18.fna.fbcdn.net/v/t39.30808-1/634869906_890413970278498_2100543243942410888_n.jpg?stp=dst-jpg_tt6\u0026cstp=mx828x828\u0026ctp=s200x200\u0026_nc_cat=105\u0026_nc_map=urlgen_bucketless\u0026ccb=1-7\u0026_nc_sid=e99d92\u0026_nc_eui2=AeGYFZT-5bfuDH6Esm-hKIeNbKJNKw-VINRsok0rD5Ug1BCPGon0RmMPLzeiVuXOc01ZlDCcjDYaA0xmGINMX8nm\u0026_nc_ohc=0bthof3KQSwQ7kNvwELWLXZ\u0026_nc_oc=Adpbj7iuUtwrH5eNne0LTe7VLOG4kQ5Ze0FI8_Ijnq9tsSRhCGF19DoerPUlFL57Sa8\u0026_nc_zt=24\u0026_nc_ht=scontent.fsgn5-18.fna\u0026_nc_gid=TjBNZvUf3KlorDEQ9fZy6g\u0026_nc_ss=7b3a8\u0026oh=00_AQVUPllOgErMz4Z_LRD8sddNyNnJ7RPgvLTZvra9EfCsOw\u0026oe=6B3525BB", slogan: "" },
  { name: "Nguyễn Hoàng Triết", birthday: "", gender: "Nam", ada: "", sponsor: "Nguyễn Hoàng Hiệp", title: "Leader 6%", portrait: "https://scontent.fsgn5-15.fna.fbcdn.net/v/t39.30808-1/925407630_2427872071287945_2168643779113643640_n.jpg?stp=cp6_dst-jpg_tt6\u0026cstp=mx1652x1652\u0026ctp=s160x160\u0026_nc_cat=103\u0026_nc_map=urlgen_bucketless\u0026ccb=1-7\u0026_nc_sid=e99d92\u0026_nc_eui2=AeF3rPWv0MG7tkxD1a7U-lwdtupGMchUMxO26kYxyFQzE20-7h9w_FJOMOiXLDyNYoZxMwURcEkOJJUQ7YYDtFVm\u0026_nc_ohc=pVVyYwmuQmwQ7kNvwF4vI_t\u0026_nc_oc=AdqSwV2zm3o-BsHaaFACh2MnAcySk-thy0yEhk64vO58qgaF16nQ3U07VmIHk558VHI\u0026_nc_zt=24\u0026_nc_ht=scontent.fsgn5-15.fna\u0026_nc_gid=PTIiYeD6oEqZ78xLKn4IcA\u0026_nc_ss=7b3a8\u0026oh=00_AQXfz0S5NNF3BYW0dYarDUKdgHZQmylNlPRZnDdd6jqh6Q\u0026oe=6B353092", slogan: "" },
  { name: "Hồ Xuân Hồng Hạnh", birthday: "", gender: "Nữ", ada: "", sponsor: "Nguyễn Lưu Hoàng Bảo", title: "Leader 12%", portrait: "https://scontent.fsgn5-19.fna.fbcdn.net/v/t39.30808-6/792822071_1085920327259653_7919697087470572229_n.jpg?stp=cp6_dst-jpg_tt6\u0026cstp=mx2048x1536\u0026ctp=s2048x1536\u0026_nc_cat=107\u0026_nc_map=urlgen_bucketless\u0026ccb=1-7\u0026_nc_sid=cc71e4\u0026_nc_eui2=AeGt4ggJZpvuVai1aGNm_LUopNbsgacKpMik1uyBpwqkyPqr4_i1LSKVibZijD0pQEBhYoJFIx6b6iSyG51yxlbS\u0026_nc_ohc=fDI1PuV3ngwQ7kNvwHPy-D8\u0026_nc_oc=AdqxBllJ519CI3cB-U5eMAabRATnWKiReFf9AE48E-DECBxe_SzpqgIE0l6v8mpzsOo\u0026_nc_zt=23\u0026_nc_ht=scontent.fsgn5-19.fna\u0026_nc_gid=CB5M8g2Ag2dHk5L1JVZ54g\u0026_nc_ss=7b3a8\u0026oh=00_AQWclLU8kLSxWB7QgWz5jlxEihaNvuAxm_HzmBQdubyEpQ\u0026oe=6B351A98", slogan: "" },
  { name: "Lâm Hải My", birthday: "", gender: "Nữ", ada: "", sponsor: "Hồ Xuân Hồng Hạnh", title: "Leader 9%", portrait: "https://scontent.fsgn5-9.fna.fbcdn.net/v/t39.30808-6/893978782_1107688472182080_9127997270724196566_n.avif?stp=dst-jpg_tt6\u0026cstp=mx960x960\u0026ctp=s960x960\u0026_nc_cat=101\u0026_nc_map=urlgen_bucketless\u0026ccb=1-7\u0026_nc_sid=a5f93a\u0026_nc_eui2=AeHWSTYsVVaUYxC5FrJWeRzZEZnnupS5CMsRmee6lLkIy-DCxjzrIygfz1VEzCUEfWoU596EpiGpJKzs4aRFfarQ\u0026_nc_ohc=Kt3dJWNXwhQQ7kNvwH6wnuN\u0026_nc_oc=AdqoV0U_5f_WGzjfurFbQW0IjIffvsQnt2KoUeZQQy8QkWfLRbEzmyfri_oqGPRNyAg\u0026_nc_zt=23\u0026_nc_ht=scontent.fsgn5-9.fna\u0026_nc_gid=65hskhegyY3rmepEOoHURw\u0026_nc_ss=7b3a8\u0026oh=00_AQXva0KwYqP-2bxO0x1L3285QQ2Uhg2vKMVvdwkjCnLaKA\u0026oe=6B354336", slogan: "" },
  { name: "Nguyễn Phú Nhuận", birthday: "", gender: "Nam", ada: "", sponsor: "Lâm Hải My", title: "Leader 9%", portrait: "https://scontent.fsgn5-18.fna.fbcdn.net/v/t39.30808-6/604761251_4211253952526102_479594377697516748_n.jpg?stp=dst-jpg_tt6\u0026cstp=mx1920x1913\u0026ctp=s1920x1913\u0026_nc_cat=102\u0026_nc_map=urlgen_bucketless\u0026ccb=1-7\u0026_nc_sid=6ee11a\u0026_nc_eui2=AeF4lsEEwxuRUgujkBdIn9lJwBVJSRwWXU7AFUlJHBZdTuZ-xomtgjh1zCAxKg_X8rCgV9EmSu8F3XHSJMADBScH\u0026_nc_ohc=GAHH5_H5jjgQ7kNvwFuR99B\u0026_nc_oc=AdoCYsq6KRq-tBwgec4cSSm1lLu4DhGtjH_vVwROgLKHDlWlX6qvPhlcqJrwwKzbc1c\u0026_nc_zt=23\u0026_nc_ht=scontent.fsgn5-18.fna\u0026_nc_gid=2A0WWp3rt4GeO-ZisNO93Q\u0026_nc_ss=7b3a8\u0026oh=00_AQUUZcVgXdAvgObCgTmoNBpPyCh__OZTNeZyW3Rrp9fXvg\u0026oe=6B35309F", slogan: "" },
  { name: "Châu Trần Quốc Khang", birthday: "", gender: "Nam", ada: "", sponsor: "Lâm Hải My", title: "Leader 6%", portrait: "https://scontent.fsgn5-15.fna.fbcdn.net/v/t39.30808-1/854187636_1437682741893755_2062695019337275679_n.avif?stp=dst-jpg_tt6\u0026cstp=mx960x960\u0026ctp=s200x200\u0026_nc_cat=107\u0026_nc_map=urlgen_bucketless\u0026ccb=1-7\u0026_nc_sid=e99d92\u0026_nc_eui2=AeFsajKKI1w-ANwNVqSXcIakas3GA_AA18JqzcYD8ADXwtDtYziK1WBxXQtMlOXaO3Y_nIIfAYSuqz56bFN_zLAE\u0026_nc_ohc=LD_H4Ww84f8Q7kNvwFjHM3R\u0026_nc_oc=AdomxtrvZY2pWPdhAj23A3HFKa7U2Aoo-P-2fdVSc0s3_8Z4woc7hasvY3dZ-atBHVk\u0026_nc_zt=24\u0026_nc_ht=scontent.fsgn5-15.fna\u0026_nc_gid=361T27zEG_LJtAD_gmVK8w\u0026_nc_ss=7b3a8\u0026oh=00_AQX-ait9Ff-VF8W2WkFBxA0IFg_f0WftZAXv8AyKf3jJKw\u0026oe=6B351D66", slogan: "Tinh thần Quật khởi" },
  { name: "Ngô Minh Khánh", birthday: "", gender: "Nam", ada: "", sponsor: "Nguyễn Phú Nhuận", title: "Leader 6%", portrait: "https://scontent.fsgn5-6.fna.fbcdn.net/v/t39.30808-6/926022203_4695266877466476_5122081626212734989_n.jpg?stp=dst-jpg_tt6\u0026cstp=mx1632x1638\u0026ctp=s1632x1638\u0026_nc_cat=105\u0026_nc_map=urlgen_bucketless\u0026ccb=1-7\u0026_nc_sid=6ee11a\u0026_nc_eui2=AeGUGO8vQFTjNkm8HyuIO2cjevmOX3PbbRV6-Y5fc9ttFcDXyOjOgYA1E2ya532C4s_7Fa8cQ5GVJm5doxHE6qaR\u0026_nc_ohc=WcJQBJUd2qkQ7kNvwFK3wQG\u0026_nc_oc=AdpgWwo33vr5rZsOFaFcajeH_gTmY-yHt2q8GlCX7-Rx-Cyn59jO6g6mMn0wp_sg6Zs\u0026_nc_zt=23\u0026_nc_ht=scontent.fsgn5-6.fna\u0026_nc_gid=m0SfoXgzP7Ow1CLraAiX9g\u0026_nc_ss=7b3a8\u0026oh=00_AQWEuyfvhPIWnKf667PNG-_mq4Wf2dLRJ9r2m1-oE0SgAg\u0026oe=6B354333", slogan: "Nếu cuộc sống không như bạn mong muốn Hãy tìm cách thay đổi nó" },
  { name: "Nguyễn Huỳnh Bích Trâm", birthday: "", gender: "Nữ", ada: "", sponsor: "Ngô Minh Khánh", title: "Leader 6%", portrait: "https://scontent.fsgn5-11.fna.fbcdn.net/v/t39.30808-1/896978775_122136796358733224_976293182521162576_n.jpg?stp=dst-jpg_tt6\u0026cstp=mx1920x1920\u0026ctp=s200x200\u0026_nc_cat=109\u0026_nc_map=urlgen_bucketless\u0026ccb=1-7\u0026_nc_sid=e99d92\u0026_nc_eui2=AeF47nGqLU9OoUVf1sJQyRZnt7ScYh0NWJ63tJxiHQ1YnnfKpsxre8Wgd8YQB9Zm5VftJle1BxTP29MEfuCEWobx\u0026_nc_ohc=7xyK2mijQbkQ7kNvwGdTmDJ\u0026_nc_oc=Adq7gKFqgycZxGdED9zOgG5WvjY0f4uIZnqX-q46h90DGG8oap4we-L_HIMuv_6qLPc\u0026_nc_zt=24\u0026_nc_ht=scontent.fsgn5-11.fna\u0026_nc_gid=P5csOHDJi1IBuUJ8gHL8iQ\u0026_nc_ss=7b3a8\u0026oh=00_AQV-Yh_ByLR2RwavZy1l3-ZJ2QIGUbL_8SSlsaWp2TI-HA\u0026oe=6B35255A", slogan: "" },
  { name: "Hà Ngọc Xuyến", birthday: "", gender: "Nữ", ada: "", sponsor: "Châu Trần Quốc Khang", title: "ABO", portrait: "", slogan: "" },
  { name: "Lê Minh Thắng", birthday: "", gender: "Nam", ada: "", sponsor: "Châu Trần Quốc Khang", title: "ABO", portrait: "", slogan: "" },
  { name: "Nguyễn Ngọc Hảo", birthday: "", gender: "Nam", ada: "", sponsor: "Châu Trần Quốc Khang", title: "ABO", portrait: "", slogan: "" },
  { name: "Nguyễn Đình Tiến Đạt", birthday: "", gender: "Nam", ada: "", sponsor: "Châu Trần Quốc Khang", title: "ABO", portrait: "", slogan: "" },
  { name: "Tiền Thị Nhựt Linh", birthday: "", gender: "Nữ", ada: "", sponsor: "Châu Trần Quốc Khang", title: "ABO", portrait: "", slogan: "" },
  { name: "Vũ Châu Giang", birthday: "", gender: "Nam", ada: "", sponsor: "Nguyễn Lưu Hoàng Bảo", title: "Bronze", portrait: "https://scontent.fsgn5-3.fna.fbcdn.net/v/t39.30808-1/939741205_1029183550259615_8730933263029146066_n.avif?stp=dst-jpg_tt6\u0026cstp=mx960x960\u0026ctp=s200x200\u0026_nc_cat=110\u0026_nc_map=urlgen_bucketless\u0026ccb=1-7\u0026_nc_sid=1d2534\u0026_nc_eui2=AeHAMSYHJL2043TJSJPHKG_1vRZoXJ1ruKy9FmhcnWu4rGJU9mX4TXqzlgiTCbTGbSEvNaos4p_vicl7clkklQrS\u0026_nc_ohc=KiIlkHji5LoQ7kNvwGLNpyr\u0026_nc_oc=Adr8wQN75OidMaoSMoN-3NzdIxmf6WuqqOe8rQnGb-ljxbfrS-G6Sxlm-0CyMKA8Zsw\u0026_nc_zt=24\u0026_nc_ht=scontent.fsgn5-3.fna\u0026_nc_gid=Duwz3RqtapYp3rwvdHDdkA\u0026_nc_ss=7b3a8\u0026oh=00_AQYz4JLBnHo4wuQ-AY2RPlbo8t2j2HvvYFOm66_n-sGfjw\u0026oe=6B3A5B26", slogan: "" },
  { name: "Mai Anh Khoa", birthday: "", gender: "Nam", ada: "", sponsor: "Vũ Châu Giang", title: "Leader 12%", portrait: "https://scontent.fsgn5-12.fna.fbcdn.net/v/t39.30808-6/928195439_4725811231074925_805826826636154073_n.avif?stp=dst-jpg_tt6\u0026cstp=mx1920x1933\u0026ctp=s552x414\u0026_nc_cat=105\u0026_nc_map=urlgen_bucketless\u0026ccb=1-7\u0026_nc_sid=a5f93a\u0026_nc_eui2=AeFd_NAFFjiy6nu9X4nv-qjyohfqWMManUuiF-pYwxqdS1wpjSm-h3GUyJTFC5zEL3xXPFT9kRDK3kxtbwtfNOOQ\u0026_nc_ohc=T2aSd1xx6e8Q7kNvwHdnI1A\u0026_nc_oc=Adpm5JyTe_pAzqXj3JwZLWNOoJ8iAoDNH955vB1Lrxv9TNV0kLRNPfmk7jxT3T5_aGE\u0026_nc_zt=23\u0026_nc_ht=scontent.fsgn5-12.fna\u0026_nc_gid=cTra1eyQOloso1oFON7JBw\u0026_nc_ss=7b3a8\u0026oh=00_AQY9oQoKlqG5Viq6HBIG9S-MbWOW8wSB3bb0Ks4jJYu3Rw\u0026oe=6B3A49F3", slogan: "" },
  { name: "Lý Kim Bảo", birthday: "", gender: "Nam", ada: "", sponsor: "Vũ Châu Giang", title: "Leader 6%", portrait: "", slogan: "" },
  { name: "Vũ Võ Châu Nương", birthday: "", gender: "Nữ", ada: "", sponsor: "Vũ Châu Giang", title: "Leader 6%", portrait: "", slogan: "" },
  { name: "Bùi Hoàng Gia Phúc", birthday: "", gender: "Nam", ada: "", sponsor: "Vũ Võ Châu Nương", title: "ABO", portrait: "", slogan: "" },
  { name: "Mai Anh Tuấn", birthday: "", gender: "Nam", ada: "", sponsor: "Mai Anh Khoa", title: "Leader 12%", portrait: "https://scontent.fsgn5-8.fna.fbcdn.net/v/t39.30808-1/923466215_122260940192119338_5144744591068633791_n.jpg?stp=dst-jpg_tt6\u0026cstp=mx1122x1136\u0026ctp=s200x200\u0026_nc_cat=108\u0026_nc_map=urlgen_bucketless\u0026ccb=1-7\u0026_nc_sid=1d2534\u0026_nc_eui2=AeGawoUDpUSYa7TjFcM9dk0DlCOvXuBHebWUI69e4Ed5tdmGWhrlmwq2ZxuhLMVHcf3m23QJcJPqFWzLFkkTQyxL\u0026_nc_ohc=Np9FQblgNa0Q7kNvwEolTRX\u0026_nc_oc=Adru20-NBHtRl14Ec59X2cpoxS5OCdOEnZoGfdclugDjPJdSnuyHP0V11lSb_1RG8bA\u0026_nc_zt=24\u0026_nc_ht=scontent.fsgn5-8.fna\u0026_nc_gid=IoF-hjlVL8q4lycFVLM_WQ\u0026_nc_ss=7b3a8\u0026oh=00_AQYNF5whohZWL64D5zMxbEnPO52w1wBHv4d7csMUzOontQ\u0026oe=6B3A5836", slogan: "" },
  { name: "Nguyễn Văn Long", birthday: "", gender: "Nam", ada: "", sponsor: "Mai Anh Tuấn", title: "Leader 9%", portrait: "https://scontent.fsgn5-13.fna.fbcdn.net/v/t39.30808-6/917339595_1798329304581768_7591937812146811444_n.jpg?stp=dst-jpg_tt6\u0026cstp=mx1440x1440\u0026ctp=s1440x1440\u0026_nc_cat=110\u0026_nc_map=urlgen_bucketless\u0026ccb=1-7\u0026_nc_sid=6ee11a\u0026_nc_eui2=AeGXIekabbiQsYuMzQ2fOCPUFILsFwwUxeAUguwXDBTF4LZPFeMLAIGdg_v251o4GNXKmhP1sWn0BXVYv5G1nZs7\u0026_nc_ohc=Lxx7JDfWVC4Q7kNvwGmaXXP\u0026_nc_oc=AdpV7oftTMl3riGX2DEOCvGnxBmjsbPJKpDbMhdO8GHa68qQ-40rJfa-N5REXL8Cxog\u0026_nc_zt=23\u0026_nc_ht=scontent.fsgn5-13.fna\u0026_nc_gid=sqgiBZvq8fJr89RJVk4Hbw\u0026_nc_ss=7b3a8\u0026oh=00_AQYQuqCIkEA412-iiKi2J5wBdi3kyeZ2t7lu7zOmlmXsAg\u0026oe=6B3A4A9A", slogan: "" },
  { name: "Phạm Gia Khánh", birthday: "", gender: "Nam", ada: "", sponsor: "Nguyễn Văn Long", title: "ABO", portrait: "", slogan: "" },
  { name: "Nguyễn Trung Tín", birthday: "", gender: "Nam", ada: "", sponsor: "Phạm Gia Khánh", title: "ABO", portrait: "", slogan: "" },
  { name: "Nguyễn Thành Nam", birthday: "", gender: "Nam", ada: "", sponsor: "Mai Anh Tuấn", title: "Leader 6%", portrait: "https://scontent.fsgn5-14.fna.fbcdn.net/v/t39.30808-6/702571286_966986459409666_8496976381789661936_n.jpg?stp=dst-jpg_tt6\u0026cstp=mx964x970\u0026ctp=s964x970\u0026_nc_cat=107\u0026_nc_map=urlgen_bucketless\u0026ccb=1-7\u0026_nc_sid=6ee11a\u0026_nc_eui2=AeFanzTZmppBtjbOITbcMW_l1cbU5LNbCzLVxtTks1sLMt2DF3fPE8c6ABH2H4GR3g6MYWZ9RYixcb5Gr8knkbdo\u0026_nc_ohc=e79dlhx6uVcQ7kNvwGLt0Zv\u0026_nc_oc=Adpuwknid85PEjivBNmAt4nu_it-WYwgN9xWJgf5t5SBTFPjbenxHy7eEil-LOl9h3s\u0026_nc_zt=23\u0026_nc_ht=scontent.fsgn5-14.fna\u0026_nc_gid=_YP4zmVKKx4lXK42It5Cvg\u0026_nc_ss=7b3a8\u0026oh=00_AQbHxLIsovzmg0A0VR-Mptxf_0iCNvKsjLTd9pX-O_Zm1g\u0026oe=6B3A56AF", slogan: "" },
  { name: "Nguyễn Khắc Tiến", birthday: "", gender: "Nam", ada: "", sponsor: "Nguyễn Thành Nam", title: "Leader 6%", portrait: "", slogan: "" },
  { name: "Trà Thị Mỹ Duyên", birthday: "", gender: "Nữ", ada: "", sponsor: "Trình Nguyễn Tuấn Thành", title: "Leader 12%", portrait: "", slogan: "" },
  { name: "Nguyễn Thị Anh Thơ", birthday: "", gender: "Nữ", ada: "", sponsor: "Trà Thị Mỹ Duyên", title: "Leader 6%", portrait: "", slogan: "" },
  { name: "Phạm Đan Huy", birthday: "", gender: "Nam", ada: "", sponsor: "Trà Thị Mỹ Duyên", title: "Leader 6%", portrait: "", slogan: "" },
  { name: "Mạc Anh Hào", birthday: "", gender: "Nam", ada: "", sponsor: "Trình Nguyễn Tuấn Thành", title: "Leader 9%", portrait: "", slogan: "" },
  { name: "Đinh Khánh Toàn", birthday: "", gender: "Nam", ada: "", sponsor: "Mạc Anh Hào", title: "Leader 9%", portrait: "", slogan: "" },
  { name: "Phạm Minh Thuận", birthday: "", gender: "Nam", ada: "", sponsor: "Đinh Khánh Toàn", title: "Leader 6%", portrait: "", slogan: "" },
  { name: "Hồ Hồng Phúc", birthday: "", gender: "Nam", ada: "", sponsor: "Đinh Khánh Toàn", title: "Leader 6%", portrait: "", slogan: "" },
  { name: "Võ Hàn Bách", birthday: "", gender: "Nam", ada: "", sponsor: "Đinh Khánh Toàn", title: "Leader 6%", portrait: "", slogan: "" },
  { name: "Nguyễn Phạm Kim Thư", birthday: "", gender: "Nữ", ada: "", sponsor: "Mạc Anh Hào", title: "ABO", portrait: "", slogan: "" },
  { name: "Huỳnh Hữu Hoài", birthday: "", gender: "Nam", ada: "", sponsor: "Mạc Anh Hào", title: "ABO", portrait: "", slogan: "" },
  { name: "Nguyễn Văn Quốc", birthday: "", gender: "Nam", ada: "", sponsor: "Trình Nguyễn Tuấn Thành", title: "Bronze", portrait: "", slogan: "" },
  { name: "Nguyễn Minh Hiếu", birthday: "", gender: "Nam", ada: "", sponsor: "Nguyễn Văn Quốc", title: "Leader 9%", portrait: "", slogan: "" },
  { name: "Hà Tấn Đạt", birthday: "", gender: "Nam", ada: "", sponsor: "Nguyễn Minh Hiếu", title: "Leader 6%", portrait: "", slogan: "" },
  { name: "Nguyễn Thanh Quang Nhật", birthday: "", gender: "Nam", ada: "", sponsor: "Nguyễn Văn Quốc", title: "Leader 12%", portrait: "", slogan: "" },
  { name: "Phạm Lý Thành Văn", birthday: "", gender: "Nữ", ada: "", sponsor: "Nguyễn Thanh Quang Nhật", title: "Leader 12%", portrait: "", slogan: "" },
  { name: "Nguyễn Hoàng Huy", birthday: "", gender: "Nam", ada: "", sponsor: "Phạm Lý Thành Văn", title: "Leader 6%", portrait: "", slogan: "" },
  { name: "Nguyễn Duy Khang", birthday: "", gender: "Nam", ada: "", sponsor: "Phạm Lý Thành Văn", title: "Leader 6%", portrait: "", slogan: "" },
  { name: "Phan Hoàng Gia Bảo", birthday: "", gender: "Nam", ada: "", sponsor: "Nguyễn Duy Khang", title: "Leader 6%", portrait: "", slogan: "" },
  { name: "Thành Thanh Phong", birthday: "", gender: "Nam", ada: "", sponsor: "Nguyễn Hoàng Triết", title: "Leader 6%", portrait: "", slogan: "" },
  { name: "Nguyễn Anh Quân", birthday: "", gender: "Nam", ada: "", sponsor: "Nguyễn Phú Nhuận", title: "Leader 6%", portrait: "", slogan: "" },
  { name: "Lê Phúc Tiến", birthday: "", gender: "Nam", ada: "", sponsor: "Thành Thanh Phong", title: "ABO", portrait: "", slogan: "" },
];

const LOCAL_MEMBER_PORTRAITS = {
  "Trình Nguyễn Tuấn Thành": "picture/avt/01-Trình-Nguyễn-Tuấn-Thành.jpg",
  "Nguyễn Hoàng Hiệp": "picture/avt/02-Nguyễn-Hoàng-Hiệp.jpg",
  "Nguyễn Lưu Hoàng Bảo": "picture/avt/03-Nguyễn-Lưu-Hoàng-Bảo.jpg",
  "Nguyễn Hoàng Triết": "picture/avt/04-Nguyễn-Hoàng-Triết.jpg",
  "Hồ Xuân Hồng Hạnh": "picture/avt/05-Hồ-Xuân-Hồng-Hạnh.jpg",
  "Lâm Hải My": "picture/avt/06-Lâm-Hải-My.avif",
  "Nguyễn Phú Nhuận": "picture/avt/07-Nguyễn-Phú-Nhuận.jpg",
  "Châu Trần Quốc Khang": "picture/avt/08-Châu-Trần-Quốc-Khang.avif",
  "Ngô Minh Khánh": "picture/avt/09-Ngô-Minh-Khánh.jpg",
  "Nguyễn Huỳnh Bích Trâm": "picture/avt/10-Nguyễn-Huỳnh-Bích-Trâm.jpg",
};

const GOOGLE_SHEET_ID = "1TUcZ_NhzNWUM-p31BsulAOP0rm770tieNWwCPWhfACs";
const GOOGLE_SHEET_QUERY = "select A,B,C,D,E,F,G,H";
const SHEET_SYNC_INTERVAL = 5 * 60 * 1000;

const FIRE_PHOENIX_DATA = {
  organization: {
    name: "Fire Phoenix",
    shortName: "FP",
    slogan: "Đoàn Kết - Tự Chủ - Bá Chủ",
    mission:
      "Xây dựng một cộng đồng kinh doanh bền vững, nơi mỗi thành viên được hỗ trợ để phát triển năng lực, tạo giá trị và lan tỏa cuộc sống tốt đẹp hơn.",
    vision:
      "Xây dựng đội nhóm kinh doanh hiệu quả",
    founded: "Tháng 4/2025",
    memberCount: String(SHEET_MEMBERS.length),
  },

  leaders: SHEET_MEMBERS.slice(0, 2).map((member) => ({
    ...member,
    role: "Đồng sáng lập & Lãnh đạo",
  })),

  members: SHEET_MEMBERS.slice(2).map((member, index) => ({
    ...member,
    role: "Thành viên Fire Phoenix",
    number: index + 1,
  })),

  timeline: [
    {
      date: "4/2025",
      title: "Fire Phoenix chính thức được thành lập",
      description:
        "Doanh nghiệp được khởi tạo bởi hai lãnh đạo Trình Nguyễn Tuấn Thành và Nguyễn Hoàng Hiệp, với định hướng xây dựng một cộng đồng kinh doanh mạng chuyên nghiệp và bền vững.",
    },
    {
      date: "8/2026",
      title: "Thay đổi lớn",
      description:
        "Từ tầm nhìn chiến lược của các Lãnh Đạo, Fire Phoenix đã có những sự chuyển đổi nhằm phát triển lớn mạnh hơn nữa",
    },
    {
      date: "12/2026",
      title: "Cộng đồng có hơn 60 thành viên",
      description:
        "Đến tháng 12/2026, Fire Phoenix đã phát triển với hơn 60 thành viên và tiếp tục mở rộng mạng lưới.",
    },
    {
      date: "27/12/2026",
      title: "Team Building Thủy Châu",
      description:
        "Các thành viên Fire Phoenix cùng tham gia hoạt động Team Building tại Thủy Châu.",
      images: [
        {
          src: "picture/IMG_20261228_103739 (1).jpg",
          alt: "Các thành viên Fire Phoenix trong buổi gặp mặt",
          caption: "Year End Party",
        },
        {
          src: "picture/IMG_20261228_104011.jpg",
          alt: "Tập thể Fire Phoenix tại Thủy Châu",
          caption: "Cùng nhau khám phá Thủy Châu",
        },
        {
          src: "picture/IMG_20261228_104022.jpg",
          alt: "Các thành viên Fire Phoenix chụp ảnh trên cầu",
          caption: "Lưu giữ kỷ niệm bên nhau",
        },
        {
          src: "picture/IMG_20261228_104043.jpg",
          alt: "Hoạt động ngoài trời của Fire Phoenix",
          caption: "Một ngày tràn đầy năng lượng",
        },
      ],
    },
  ],

  documents: [
    {
      title: "KIM TỨ ĐỒ",
      description: "Tài liệu kinh doanh trong thư mục tailieu.",
      file: "tailieu/KIM TỨ ĐỒ_1.pptx",
      type: "PPTX",
    },
    {
      title: "OPP BỘI TĂNG",
      description: "Tài liệu kinh doanh trong thư mục tailieu.",
      file: "tailieu/OPP BỘI TĂNG.pptx",
      type: "PPTX",
    },
    {
      title: "OPP WW 2026 - FINAL",
      description: "Tài liệu kinh doanh trong thư mục tailieu.",
      file: "tailieu/OPP_WW_2026-FINAL.pptx",
      type: "PPTX",
    },
  ],

  historyImages: [
    {
      src: "picture/lichsu/487942513_1119425933200824_4781564355743134693_n.jpg",
      alt: "Hình ảnh hoạt động cộng đồng Fire Phoenix",
      caption: "Khoảnh khắc hoạt động cộng đồng",
    },
    {
      src:
        "picture/lichsu/1782962746945_7714240653536249770_g8861747819954545503_8ca9ebb9a4c54ce11d6b8b339f134105.jpg",
      alt: "Hình ảnh sự kiện Fire Phoenix",
      caption: "Hành trình cùng nhau phát triển",
    },
  ],

  contact: {
    firePhoenix: {
      address: "",
      phone: "",
      email: "",
      facebook: "",
      zalo: "",
    },
    amwayVietnam: {
      name: "Công ty TNHH Amway Việt Nam",
      address:
        "410B-C-D Nguyễn Thị Minh Khai, Phường Bàn Cờ, TP. Hồ Chí Minh, Việt Nam",
      phone: "1800-1700",
      email: "vnhelpdesk@amway.com.vn",
      website: "https://www.amway.com.vn/",
      amwayNow: "https://amwaynow.com.vn/",
    },
  },
};

function normalizeSheetRows(rows) {
  return rows
    .map((row) => {
      const getValue = (index) => {
        const cell = row.c && row.c[index];
        return cell && cell.v !== undefined && cell.v !== null
          ? String(cell.v).trim()
          : "";
      };
      return {
        name: getValue(0),
        birthday: getValue(1),
        gender: getValue(2),
        ada: getValue(3),
        sponsor: getValue(4),
        title: getValue(5),
        portrait: getValue(6),
        slogan: getValue(7),
      };
    })
    .filter(
      (person) =>
        person.name && person.name !== "Họ Tên" && person.name !== "Fire Phoenix"
    );
}

function applySheetMembers(rows) {
  const normalized = normalizeSheetRows(rows);
  if (!normalized.length) return false;

  const memberSignature = (members) =>
    JSON.stringify(
      members.map((member) => [
        member.name,
        member.birthday,
        member.gender,
        member.ada,
        member.sponsor,
        member.title,
        member.portrait,
        member.slogan,
      ])
    );
  const currentMembers = [
    ...FIRE_PHOENIX_DATA.leaders,
    ...FIRE_PHOENIX_DATA.members,
  ];
  if (memberSignature(normalized) === memberSignature(currentMembers)) {
    return false;
  }

  FIRE_PHOENIX_DATA.leaders = normalized.slice(0, 2).map((member) => ({
    ...member,
    role: "Đồng sáng lập & Lãnh đạo",
  }));

  FIRE_PHOENIX_DATA.members = normalized.slice(2).map((member, index) => ({
    ...member,
    role: "Thành viên Fire Phoenix",
    number: index + 1,
  }));

  FIRE_PHOENIX_DATA.organization.memberCount = String(normalized.length);
  return true;
}

function parseSheetResponse(response) {
  if (!response || !response.table || !Array.isArray(response.table.rows)) {
    throw new Error("Google Sheet response is invalid.");
  }
  return normalizeSheetRows(response.table.rows);
}

function syncSheetMembers() {
  return new Promise((resolve) => {
    const callbackName = `__firePhoenixSheetCallback_${Date.now()}`;
    const script = document.createElement("script");
    const timeout = window.setTimeout(() => {
      cleanup();
      resolve(false);
    }, 12000);

    function cleanup() {
      window.clearTimeout(timeout);
      delete window[callbackName];
      script.remove();
    }

    window[callbackName] = (response) => {
      try {
        const rows = parseSheetResponse(response);
        const updated = applySheetMembers(rows);
        cleanup();
        resolve(updated);
      } catch (error) {
        cleanup();
        resolve(false);
      }
    };

    script.onerror = () => {
      cleanup();
      resolve(false);
    };
    script.src =
      `https://docs.google.com/spreadsheets/d/${GOOGLE_SHEET_ID}/gviz/tq` +
      `?tqx=out:json;responseHandler:${callbackName}` +
      `&tq=${encodeURIComponent(GOOGLE_SHEET_QUERY)}`;
    document.head.appendChild(script);
  });
}

function startSheetSync(onUpdate) {
  onUpdate();
  let syncInProgress = false;

  function syncIfVisible() {
    if (document.visibilityState === "hidden" || syncInProgress) return;

    syncInProgress = true;
    syncSheetMembers()
      .then((updated) => {
        if (updated) onUpdate();
      })
      .finally(() => {
        syncInProgress = false;
      });
  }

  syncIfVisible();
  window.setInterval(syncIfVisible, SHEET_SYNC_INTERVAL);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") syncIfVisible();
  });
}

function updateMemberCount() {
  const target = document.querySelector("[data-member-count]");
  if (target) {
    target.textContent = FIRE_PHOENIX_DATA.organization.memberCount;
  }
}

function getInitials(name) {
  if (!name) return "FP";
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(-2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function portraitMarkup(person, className = "") {
  if (person.portrait) {
    const fallbackPortrait =
      LOCAL_MEMBER_PORTRAITS[person.name] || "picture/logo doanh nghiep.jpg";
    return `<img class="${className} portrait-image" src="${encodeURI(person.portrait)}" data-fallback="${encodeURI(fallbackPortrait)}" alt="Chân dung ${person.name}" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.onerror=null;this.src=this.dataset.fallback">`;
  }
  return `<div class="${className} avatar" aria-hidden="true">${getInitials(person.name)}</div>`;
}

function portraitLinkMarkup(person, className, href) {
  return `<a class="portrait-link" href="${href}" aria-label="Mở hồ sơ ${person.name}">${portraitMarkup(person, className)}</a>`;
}

function renderDetail(targetId) {
  const target = document.getElementById(targetId);
  if (!target) return;

  const params = new URLSearchParams(window.location.search);
  const type = params.get("type");
  const id = params.get("id");
  let person;
  let backHref;
  let backLabel;

  if (type === "leader") {
    person = FIRE_PHOENIX_DATA.leaders[Number(id)];
    backHref = "trangchu.html";
    backLabel = "Về trang chủ";
  } else if (type === "member") {
    const memberNumber = Number(id);
    if (
      Number.isInteger(memberNumber) &&
      memberNumber >= 1 &&
      memberNumber <= FIRE_PHOENIX_DATA.members.length
    ) {
      const member = FIRE_PHOENIX_DATA.members[memberNumber - 1];
      person = {
        ...member,
        name: member.name || `Thành viên ${String(memberNumber).padStart(2, "0")}`,
      };
      backHref = "thanhvien.html";
      backLabel = "Về danh sách thành viên";
    }
  }

  if (!person) {
    target.innerHTML = `
      <article class="content-card">
        <h2>Không tìm thấy thông tin</h2>
        <p>Liên kết chi tiết không hợp lệ hoặc dữ liệu chưa được cập nhật.</p>
        <a class="back-link" href="trangchu.html">← Về trang chủ</a>
      </article>
    `;
    return;
  }

  const detailFields = [
    ["Ngày sinh", person.birthday],
    ["Giới tính", person.gender],
    ["Mã ADA", person.ada],
    ["Người bảo trợ", person.sponsor],
  ];

  target.innerHTML = `
    <article class="profile-detail-card reveal">
      <div class="profile-detail-photo">
        ${portraitMarkup(person, "profile-detail-avatar")}
        <p class="profile-detail-quote">${person.slogan ? `“${person.slogan}”` : "Cùng nhau kiến tạo giá trị, lan tỏa hạnh phúc."}</p>
      </div>
      <div class="profile-detail-content">
        <header class="profile-detail-heading">
          <div class="profile-detail-kicker">
            <span class="profile-detail-heading-portrait">${portraitMarkup(person, "profile-detail-heading-avatar")}</span>
            <p class="eyebrow">Hồ sơ thành viên</p>
          </div>
          <h2>${person.name}</h2>
          <div class="profile-detail-badges">
            <span class="role">${person.role}</span>
            ${person.title ? `<span class="profile-title-badge">${person.title}</span>` : ""}
          </div>
        </header>
        <section class="profile-detail-facts" aria-label="Thông tin cá nhân">
          ${detailFields
            .map(
              ([label, value]) => `
                <div class="profile-fact">
                  <span>${label}</span>
                  <strong>${valueOrEmpty(value)}</strong>
                </div>
              `
            )
            .join("")}
        </section>
        <section class="profile-journey" aria-labelledby="profile-journey-title">
          <p class="eyebrow">Hành trình phát triển</p>
          <h3 id="profile-journey-title">Những dấu mốc của ${person.name}</h3>
          <div class="profile-journey-empty">Các cột mốc sẽ được bổ sung khi có thông tin hành trình.</div>
        </section>
        <a class="back-link" href="${backHref}">← ${backLabel}</a>
      </div>
    </article>
  `;
}

function valueOrEmpty(value) {
  return value ? value : '<span class="empty-value">Chưa cập nhật</span>';
}

function buildNav(activePage) {
  const pages = [
    ["trangchu", "Trang chủ", "trangchu.html"],
    ["lichsu", "Lịch sử", "lichsu.html"],
    ["thanhvien", "Thành viên", "thanhvien.html"],
    ["dulieu", "Dữ liệu", "dulieu.html"],
    ["lienhe", "Liên hệ", "lienhe.html"],
  ];

  return `
    <div class="container nav">
      <a class="brand" href="trangchu.html" aria-label="Fire Phoenix - Trang chủ">
        <img src="picture/logo doanh nghiep.jpg" alt="Logo Fire Phoenix">
        <span class="brand-text">Fire Phoenix</span>
      </a>
      <button class="menu-button" type="button" aria-label="Mở menu" aria-expanded="false">☰</button>
      <ul class="nav-links">
        ${pages
          .map(
            ([key, label, href]) =>
              `<li><a href="${href}" class="${activePage === key ? "active" : ""}">${label}</a></li>`
          )
          .join("")}
      </ul>
    </div>
  `;
}

function buildFooter() {
  return `
    <div class="container footer-grid">
      <p>© ${new Date().getFullYear()} Fire Phoenix. Cùng phát triển bền vững.</p>
      <div class="footer-links">
        <a href="trangchu.html">Trang chủ</a>
        <a href="lienhe.html">Liên hệ</a>
        <a href="https://www.amway.com.vn/" target="_blank" rel="noopener">Amway Việt Nam</a>
      </div>
    </div>
  `;
}

function initializeShell(activePage) {
  const header = document.getElementById("site-header");
  const footer = document.getElementById("site-footer");
  if (header) {
    header.innerHTML = buildNav(activePage);
    const menuButton = header.querySelector(".menu-button");
    const navLinks = header.querySelector(".nav-links");
    let pageNavigationStarted = false;

    menuButton.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(open));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", (event) => {
        if (
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey ||
          link.target
        ) {
          return;
        }

        if (pageNavigationStarted) {
          event.preventDefault();
          return;
        }

        const destination = new URL(link.href, window.location.href);
        if (destination.origin !== window.location.origin) return;

        event.preventDefault();
        pageNavigationStarted = true;
        document.body.classList.remove("page-entering");

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          window.location.assign(destination.href);
          return;
        }

        document.body.classList.add("page-leaving");
        window.setTimeout(() => window.location.assign(destination.href), 280);
      });
    });
  }
  if (footer) footer.innerHTML = buildFooter();

  window.addEventListener("pageshow", () => {
    document.body.classList.remove("page-leaving");
  });

  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.body.classList.add("page-entering");
    window.setTimeout(() => document.body.classList.remove("page-entering"), 500);
  }

  document.querySelectorAll(".hero, .page-hero, .detail-hero").forEach((hero) => {
    if (hero.querySelector(".phoenix-watermark")) return;
    const watermark = document.createElement("img");
    watermark.className = "phoenix-watermark";
    watermark.src = "picture/logo doanh nghiep.jpg";
    watermark.alt = "";
    watermark.setAttribute("aria-hidden", "true");
    hero.appendChild(watermark);
  });
}

function renderLeaders(targetId) {
  const target = document.getElementById(targetId);
  if (!target) return;
  target.innerHTML = FIRE_PHOENIX_DATA.leaders
    .map(
      (leader, index) => `
        <article class="leader-card home-leader-card reveal">
          <div class="home-leader-portrait">${portraitLinkMarkup(leader, "leader-avatar", `chitiet.html?type=leader&id=${index}`)}</div>
          <div class="home-leader-copy">
            <h3>${leader.name}</h3>
            <span class="role">${leader.role}</span>
            ${leader.title ? `<p class="home-leader-title">${leader.title}</p>` : ""}
            ${leader.slogan ? `<p class="home-leader-slogan">“${leader.slogan}”</p>` : ""}
            <a class="detail-link" href="chitiet.html?type=leader&id=${index}">Xem thông tin chi tiết</a>
          </div>
        </article>
      `
    )
    .join("");
}

function renderTimeline(targetId) {
  const target = document.getElementById(targetId);
  if (!target) return;
  const milestones = FIRE_PHOENIX_DATA.timeline;
  if (!milestones.length) {
    target.innerHTML = '<p class="history-empty">Các cột mốc sẽ được cập nhật sớm.</p>';
    return;
  }

  target.innerHTML = `
    <div class="history-experience">
      <div class="history-milestones" aria-label="Các cột mốc lịch sử">
        ${milestones
          .map(
            (item, index) => `
              <button class="history-milestone" type="button" data-milestone-index="${index}" aria-pressed="false">
              <span class="history-milestone-image" aria-hidden="true">
                ${
                  item.images && item.images.length
                    ? `<img src="${encodeURI(item.images[0].src)}" alt="" loading="lazy" decoding="async">`
                    : '<span class="history-milestone-placeholder">FP</span>'
                }
              </span>
                <strong>${item.date}</strong>
                <span>${item.title}</span>
              </button>
            `
          )
          .join("")}
      </div>
      <article class="history-story-card" aria-live="polite"></article>
    </div>
  `;

  const buttons = [...target.querySelectorAll(".history-milestone")];
  const story = target.querySelector(".history-story-card");

  function showMilestone(index) {
    const item = milestones[index];
    buttons.forEach((button, buttonIndex) => {
      button.setAttribute("aria-pressed", String(buttonIndex === index));
    });

    const images = item.images || [];
    story.innerHTML = `
      <div class="history-story-copy">
        <p class="history-story-date">${item.date}</p>
        <h3>${item.title}</h3>
        <p>${item.description}</p>
        <div class="history-story-highlight">
          <span aria-hidden="true">✦</span>
          <div><strong>Dấu ấn nổi bật</strong><p>${item.title}</p></div>
        </div>
      </div>
      <div class="history-story-media">
        ${
          images.length
            ? `<figure class="history-story-feature">
                <img src="${encodeURI(images[0].src)}" alt="${images[0].alt}" loading="lazy" decoding="async">
                <figcaption>${images[0].caption}</figcaption>
              </figure>
              ${
                images.length > 1
                  ? `<div class="history-story-thumbnails">${images
                      .slice(1)
                      .map(
                        (image) => `
                          <figure>
                            <img src="${encodeURI(image.src)}" alt="${image.alt}" loading="lazy" decoding="async">
                            <figcaption>${image.caption}</figcaption>
                          </figure>
                        `
                      )
                      .join("")}</div>`
                  : ""
              }`
            : '<div class="history-story-placeholder"><span>Fire Phoenix</span><strong>Hành trình kiến tạo giá trị</strong></div>'
        }
      </div>
    `;
  }

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      showMilestone(Number(button.dataset.milestoneIndex));
    });
  });
  showMilestone(milestones.length - 1);
}

function renderMembers(targetId) {
  const target = document.getElementById(targetId);
  if (!target) return;
  const previousQuery = target.querySelector("#member-search")?.value || "";
  const leaderCards = FIRE_PHOENIX_DATA.leaders
    .map(
      (member, index) => `
        <article class="leader-profile-card reveal">
          <div class="leader-profile-photo">${portraitLinkMarkup(member, "leader-profile-avatar", `chitiet.html?type=leader&id=${index}`)}</div>
          <div class="leader-profile-content">
            <p class="eyebrow">Lãnh đạo Fire Phoenix</p>
            <h3>${member.name}</h3>
            <span class="role">${member.role}</span>
            ${member.slogan ? `<blockquote>${member.slogan}</blockquote>` : ""}
            ${memberMetaMarkup(member)}
            <div class="leader-profile-journey">
              <strong>Hành trình phát triển</strong>
              <p>Các dấu mốc cá nhân sẽ được cập nhật khi có thông tin.</p>
            </div>
            <a class="detail-link" href="chitiet.html?type=leader&id=${index}">Khám phá hồ sơ</a>
          </div>
        </article>
      `
    )
    .join("");

  const memberCards = FIRE_PHOENIX_DATA.members.map((member, index) => {
    return `
      <article class="member-card member-directory-card reveal">
        <div class="portrait-frame">${portraitLinkMarkup(member, "member-avatar", `chitiet.html?type=member&id=${index + 1}`)}</div>
        <div class="member-card-body">
          <span class="role">${member.role}</span>
          <h3>${member.name}</h3>
          ${member.slogan ? `<p>${member.slogan}</p>` : ""}
          ${memberMetaMarkup(member)}
          <a class="detail-link" href="chitiet.html?type=member&id=${index + 1}">Xem thông tin chi tiết</a>
        </div>
      </article>
    `;
  }).join("");

  target.innerHTML = `
    <div class="leader-profile-grid">${leaderCards}</div>
    <div class="section-heading member-section-heading">
      <p class="eyebrow">Danh sách cộng đồng</p>
      <h2>Thông tin thành viên</h2>
      <p>Khám phá chân dung và thông tin của các thành viên Fire Phoenix.</p>
    </div>
    <div class="member-search">
      <label for="member-search">Tìm theo tên hoặc mã ADA</label>
      <input id="member-search" type="search" placeholder="Nhập tên thành viên hoặc mã ADA..." autocomplete="off">
      <p class="member-search-status" role="status" aria-live="polite"></p>
    </div>
    <div class="member-grid">${memberCards}</div>
  `;

  const searchInput = target.querySelector("#member-search");
  const status = target.querySelector(".member-search-status");
  const cards = [...target.querySelectorAll(".member-directory-card")];
  const searchIndexes = FIRE_PHOENIX_DATA.members.map((member) =>
    normalizeSearchValue(`${member.name} ${member.ada}`)
  );

  function normalizeSearchValue(value) {
    return String(value || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[đĐ]/g, "d")
      .toLocaleLowerCase("vi")
      .trim();
  }

  function filterMembers() {
    const query = normalizeSearchValue(searchInput.value);
    let visibleCount = 0;
    cards.forEach((card, index) => {
      const matches = !query || searchIndexes[index].includes(query);
      card.hidden = !matches;
      if (matches) visibleCount += 1;
    });
    status.textContent = query
      ? `${visibleCount} / ${cards.length} thành viên phù hợp`
      : `${cards.length} thành viên`;
  }

  searchInput.value = previousQuery;
  searchInput.addEventListener("input", filterMembers);
  filterMembers();
}

function memberMetaMarkup(member) {
  const fields = [
    ["Ngày sinh", member.birthday],
    ["Mã ADA", member.ada],
    ["Bảo trợ", member.sponsor],
    ["Danh hiệu", member.title],
  ].filter(([, value]) => value);

  if (!fields.length) return "";
  return `<div class="member-meta">${fields
    .map(([label, value]) => `<span><b>${label}</b>${value}</span>`)
    .join("")}</div>`;
}

function renderHistoryGallery(targetId) {
  const target = document.getElementById(targetId);
  if (!target) return;
  target.innerHTML = FIRE_PHOENIX_DATA.historyImages
    .map(
      (image) => `
        <figure class="history-photo reveal">
          <img src="${encodeURI(image.src)}" alt="${image.alt}" loading="lazy" decoding="async">
          <figcaption>${image.caption}</figcaption>
        </figure>
      `
    )
    .join("");
}

function renderDocuments(targetId) {
  const target = document.getElementById(targetId);
  if (!target) return;
  target.innerHTML = FIRE_PHOENIX_DATA.documents
    .map(
      (document) => `
        <article class="document-card reveal">
          <div class="document-icon">${document.type}</div>
          <h3>${document.title}</h3>
          <p>${document.description}</p>
          <a href="${encodeURI(document.file)}" download>Tải tài liệu ↓</a>
        </article>
      `
    )
    .join("");
}

function renderContact(targetId) {
  const target = document.getElementById(targetId);
  if (!target) return;
  const fire = FIRE_PHOENIX_DATA.contact.firePhoenix;
  const amway = FIRE_PHOENIX_DATA.contact.amwayVietnam;
  target.innerHTML = `
    <article class="contact-card reveal">
      <p class="eyebrow">Fire Phoenix</p>
      <h3>Thông tin hợp tác</h3>
      <address>
        <strong>Địa chỉ:</strong> ${valueOrEmpty(fire.address)}<br>
        <strong>Điện thoại:</strong> ${valueOrEmpty(fire.phone)}<br>
        <strong>Email:</strong> ${valueOrEmpty(fire.email)}
      </address>
      <ul>
        <li><strong>Facebook:</strong> ${valueOrEmpty(fire.facebook)}</li>
        <li><strong>Zalo:</strong> ${valueOrEmpty(fire.zalo)}</li>
      </ul>
    </article>
    <article class="contact-card reveal">
      <p class="eyebrow">Amway Việt Nam</p>
      <h3>${amway.name}</h3>
      <address><strong>Trụ sở chính:</strong><br>${amway.address}</address>
      <ul>
        <li><strong>Tổng đài:</strong> <a href="tel:${amway.phone}">${amway.phone}</a></li>
        <li><strong>Email:</strong> <a href="mailto:${amway.email}">${amway.email}</a></li>
        <li><a href="${amway.website}" target="_blank" rel="noopener">Trang chính thức Amway Việt Nam ↗</a></li>
        <li><a href="${amway.amwayNow}" target="_blank" rel="noopener">AmwayNow - Cổng thông tin nhà phân phối ↗</a></li>
      </ul>
    </article>
  `;
}

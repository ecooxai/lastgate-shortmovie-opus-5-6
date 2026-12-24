import R from './ed.mjs';
R('core/mat.h',[["{ float bd=I.cus[3]; if(bd>0){","{ float bd=I.cus[3]; if(bd>0){ float sk=bl(.031f,-.017f,.066f,.011f)*.9f+bl(.017f,.006f,.070f,.009f)*.8f; float hl=bl(.050f,-.050f,.040f,.020f)*.8f+bl(0,-.081f,.080f,.007f)*.9f+bl(.017f,-.040f,.080f,.008f)*.6f; float fs=bl(0,-.034f,.100f,.012f)*.8f+bl(.040f,-.024f,.060f,.018f)*.75f+bl(.075f,.0f,.0f,.022f)*.7f; float bm=fbm(po*42.f+v3(3,7,1),3,fw*42); base=base*mix(v3(1),v3(.62f,.48f,.50f),sat(sk)*.55f)*mix(v3(1),v3(.66f,.56f,.52f),sat(hl)*.55f)*mix(v3(1),v3(1.06f,.66f,.60f),sat(fs)*.55f)*(1+.22f*bm); rough=mixf(rough,.40f,sat(bl(0,.045f,.078f,.022f)+bl(0,-.010f,.092f,.012f))*.5f);"]]);
R('js/film_core.mjs',[["o.stub??.52","o.stub??.68"]]);
R('js/shots6.mjs',[["[2.3,2.1,1.9]","[1.1,1.1,1.2]"]]);

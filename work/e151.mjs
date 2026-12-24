import R from './ed.mjs';
R('core/mat.h',[["base=base*(1-.86f*sat(1.5f*bl(.0058f,-.0415f,.0880f,.0034f)));","base=base*(1-.90f*sat(2.2f*bl(.0060f,-.0405f,.0890f,.0042f))); { float fg0=sat(.55f+1.9f*bm)*sat(bl(.026f,.048f,.070f,.022f)*1.2f+bl(0,-.018f,.092f,.010f)*.7f); base=base*mix(v3(1),v3(.70f,.55f,.47f),fg0*.75f); }"]]);

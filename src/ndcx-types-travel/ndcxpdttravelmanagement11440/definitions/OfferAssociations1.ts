import { Shopper1 } from "./Shopper1";
import { Flight5 } from "./Flight5";
import { PriceClass4 } from "./PriceClass4";
import { BagDetails2 } from "./BagDetails2";
import { OfferDetails1 } from "./OfferDetails1";
import { Services3 } from "./Services3";
import { Media11 } from "./Media11";
import { Other4 } from "./Other4";

/** OfferAssociations */
export interface OfferAssociations1 {
    /** Shopper */
    Shopper?: Shopper1;
    /** Flight */
    Flight?: Flight5;
    /** PriceClass */
    PriceClass?: PriceClass4;
    /** BagDetails */
    BagDetails?: BagDetails2;
    /** OfferDetails */
    OfferDetails?: OfferDetails1;
    /** Services */
    Services?: Services3;
    /** Media */
    Media?: Media11;
    /** Other */
    Other?: Other4;
}

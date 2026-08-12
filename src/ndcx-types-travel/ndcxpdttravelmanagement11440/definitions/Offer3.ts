import { Shopper1 } from "./Shopper1";
import { Flight5 } from "./Flight5";
import { PriceClass6 } from "./PriceClass6";
import { BagDetails2 } from "./BagDetails2";
import { OfferDetails1 } from "./OfferDetails1";
import { OtherAssociation6 } from "./OtherAssociation6";

/** Offer */
export interface Offer3 {
    /** Shopper */
    Shopper?: Shopper1;
    /** Flight */
    Flight?: Flight5;
    /** PriceClass */
    PriceClass?: PriceClass6;
    /** BagDetails */
    BagDetails?: BagDetails2;
    /** OfferDetails */
    OfferDetails?: OfferDetails1;
    /** OtherAssociation[] */
    OtherAssociation?: Array<OtherAssociation6>;
}

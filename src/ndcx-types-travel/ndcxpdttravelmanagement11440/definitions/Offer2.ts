import { Shopper } from "./Shopper";
import { Flight3 } from "./Flight3";
import { PriceClass2 } from "./PriceClass2";
import { BagDetails1 } from "./BagDetails1";
import { OfferDetails } from "./OfferDetails";
import { OtherAssociation3 } from "./OtherAssociation3";

/** Offer */
export interface Offer2 {
    /** Shopper */
    Shopper?: Shopper;
    /** Flight */
    Flight?: Flight3;
    /** PriceClass */
    PriceClass?: PriceClass2;
    /** BagDetails */
    BagDetails?: BagDetails1;
    /** OfferDetails */
    OfferDetails?: OfferDetails;
    /** OtherAssociation[] */
    OtherAssociation?: Array<OtherAssociation3>;
}

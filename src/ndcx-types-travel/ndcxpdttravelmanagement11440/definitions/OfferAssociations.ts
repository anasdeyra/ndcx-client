import { Shopper } from "./Shopper";
import { Flight3 } from "./Flight3";
import { PriceClass1 } from "./PriceClass1";
import { BagDetails1 } from "./BagDetails1";
import { OfferDetails } from "./OfferDetails";
import { Services1 } from "./Services1";
import { Media5 } from "./Media5";
import { Other1 } from "./Other1";

/** OfferAssociations */
export interface OfferAssociations {
    /** Shopper */
    Shopper?: Shopper;
    /** Flight */
    Flight?: Flight3;
    /** PriceClass */
    PriceClass?: PriceClass1;
    /** BagDetails */
    BagDetails?: BagDetails1;
    /** OfferDetails */
    OfferDetails?: OfferDetails;
    /** Services */
    Services?: Services1;
    /** Media */
    Media?: Media5;
    /** Other */
    Other?: Other1;
}

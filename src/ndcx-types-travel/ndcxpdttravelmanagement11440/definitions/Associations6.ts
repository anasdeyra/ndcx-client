import { AssociatedPassenger } from "./AssociatedPassenger";
import { ApplicableFlight } from "./ApplicableFlight";
import { PriceClass5 } from "./PriceClass5";
import { OfferDetails1 } from "./OfferDetails1";
import { AssociatedService } from "./AssociatedService";
import { Other4 } from "./Other4";

/**
 * Associations
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface Associations6 {
    /** AssociatedPassenger */
    AssociatedPassenger?: AssociatedPassenger;
    /** ApplicableFlight */
    ApplicableFlight?: ApplicableFlight;
    /** PriceClass */
    PriceClass?: PriceClass5;
    /** OfferDetailAssociation */
    OfferDetailAssociation?: OfferDetails1;
    /** IncludedService */
    IncludedService?: AssociatedService;
    /** AssociatedService */
    AssociatedService?: AssociatedService;
    /** OtherAssociation */
    OtherAssociation?: Other4;
}

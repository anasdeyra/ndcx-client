import { AssociatedPassenger } from "./AssociatedPassenger";
import { ApplicableFlight } from "./ApplicableFlight";
import { OfferDetails1 } from "./OfferDetails1";
import { BagDetailAssociation2 } from "./BagDetailAssociation2";
import { AssociatedService } from "./AssociatedService";
import { Other4 } from "./Other4";

/**
 * Associations
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface Associations5 {
    /** AssociatedPassenger */
    AssociatedPassenger?: AssociatedPassenger;
    /** ApplicableFlight */
    ApplicableFlight?: ApplicableFlight;
    /** OfferDetailAssociation */
    OfferDetailAssociation?: OfferDetails1;
    /** BagDetailAssociation */
    BagDetailAssociation?: BagDetailAssociation2;
    /** AssociatedService */
    AssociatedService?: AssociatedService;
    /** OtherAssociation */
    OtherAssociation?: Other4;
}

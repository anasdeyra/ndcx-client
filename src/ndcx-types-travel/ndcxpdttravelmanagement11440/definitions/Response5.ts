import { ALaCarteOffer3 } from "./ALaCarteOffer3";
import { DataLists8 } from "./DataLists8";
import { Metadata13 } from "./Metadata13";
import { ResponseParameters6 } from "./ResponseParameters6";
import { ServiceListProcessing } from "./ServiceListProcessing";
import { ShoppingResponse6 } from "./ShoppingResponse6";
import { Warning5 } from "./Warning5";

/**
 * Response
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface Response5 {
    /** xs:dateTime */
    OfferExpirationDateTime?: Date;
    /** ALaCarteOffer */
    ALaCarteOffer?: ALaCarteOffer3;
    /** DataLists */
    DataLists?: DataLists8;
    /** Metadata */
    Metadata?: Metadata13;
    /** ResponseParameters */
    ResponseParameters?: ResponseParameters6;
    /** ServiceListProcessing */
    ServiceListProcessing?: ServiceListProcessing;
    /** ShoppingResponse */
    ShoppingResponse?: ShoppingResponse6;
    /** Warning[] */
    Warning?: Array<Warning5>;
}

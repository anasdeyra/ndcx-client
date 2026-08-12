import { Cabin } from "./Cabin";
import { ClassOfService1 } from "./ClassOfService1";
import { BagDetailAssociation1 } from "./BagDetailAssociation1";

/**
 * FlightSegmentReference
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface FlightSegmentReference {
    /** Cabin */
    Cabin?: Cabin;
    /** ClassOfService */
    ClassOfService?: ClassOfService1;
    /** BagDetailAssociation */
    BagDetailAssociation?: BagDetailAssociation1;
    /** xs:long */
    MarriedSegmentGroup?: number;
}

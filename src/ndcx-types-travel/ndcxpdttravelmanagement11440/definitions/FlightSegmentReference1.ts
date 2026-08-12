import { Cabin1 } from "./Cabin1";
import { ClassOfService2 } from "./ClassOfService2";
import { BagDetailAssociation2 } from "./BagDetailAssociation2";

/**
 * FlightSegmentReference
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface FlightSegmentReference1 {
    /** Cabin */
    Cabin?: Cabin1;
    /** ClassOfService */
    ClassOfService?: ClassOfService2;
    /** BagDetailAssociation */
    BagDetailAssociation?: BagDetailAssociation2;
    /** xs:long */
    MarriedSegmentGroup?: number;
}

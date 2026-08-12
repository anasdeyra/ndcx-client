import { Associations4 } from "./Associations4";
import { AlternateOffers } from "./AlternateOffers";
import { Remarks3 } from "./Remarks3";

/**
 * InventoryDiscrepancyAlert
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface InventoryDiscrepancyAlert {
    /** IATA_CodeType|xs:string|pattern */
    Code?: string;
    /** Associations */
    Associations?: Associations4;
    /** AlternateOffers */
    AlternateOffers?: AlternateOffers;
    /** Remarks */
    Remarks?: Remarks3;
}

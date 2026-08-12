import { Alerts } from "./Alerts";
import { Notices1 } from "./Notices1";
import { CurrCodes } from "./CurrCodes";

/**
 * ReshopParameters
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRQ_v1`
 */
export interface ReshopParameters {
    /** Alerts */
    Alerts?: Alerts;
    /** Notices */
    Notices?: Notices1;
    /** CurrCodes */
    CurrCodes?: CurrCodes;
    /** IATA_CodeType|xs:string|pattern */
    Reason?: string;
}

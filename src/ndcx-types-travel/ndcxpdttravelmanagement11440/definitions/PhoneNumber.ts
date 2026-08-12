import { Application9 } from "./Application9";

/**
 * PhoneNumber
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRQ_v1`
 */
export interface PhoneNumber {
    /** Application */
    Application?: Application9;
    /** xs:string */
    Number?: Array<string>;
}

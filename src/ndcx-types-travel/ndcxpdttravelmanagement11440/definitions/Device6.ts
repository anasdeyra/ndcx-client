import { Type8 } from "./Type8";
import { PhoneNumber } from "./PhoneNumber";
import { Position2 } from "./Position2";

/**
 * Device
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRQ_v1`
 */
export interface Device6 {
    /** Type */
    Type?: Type8;
    /** PhoneNumber */
    PhoneNumber?: PhoneNumber;
    /** ShortDescSimpleType|xs:string|maxLength */
    IP_Address?: string;
    /** ShortDescSimpleType|xs:string|maxLength */
    MAC_Address?: string;
    /** ProperNameSimpleType|xs:string|maxLength */
    Name?: string;
    /** Position */
    Position?: Position2;
}

import { CabinProduct5 } from "./CabinProduct5";
import { FareProductDetail4 } from "./FareProductDetail4";

/**
 * fare
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface Fare1 {
    /** cabinProduct */
    cabinProduct?: CabinProduct5;
    /** fareProductDetail */
    fareProductDetail?: FareProductDetail4;
}

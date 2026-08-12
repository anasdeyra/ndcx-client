import { Desc7 } from "./Desc7";
import { CabinType8 } from "./CabinType8";

/**
 * PriceClass
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface PriceClass7 {
    /** ID_Type|xs:token */
    PriceClassID?: string;
    /** CodeType|xs:token */
    Code?: string;
    /** ProperNameType|xs:token|minLength,maxLength */
    Name?: string;
    /** CodeType|xs:token */
    FareBasisCode?: string;
    /** TextType|xs:string */
    FareBasisAppText?: string;
    /** TextType|xs:string */
    DisplayOrderText?: string;
    /** Desc[] */
    Desc?: Array<Desc7>;
    /** CabinType[] */
    CabinType?: Array<CabinType8>;
}

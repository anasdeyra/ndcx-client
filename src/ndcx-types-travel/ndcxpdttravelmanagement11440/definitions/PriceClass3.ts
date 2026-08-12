import { Desc5 } from "./Desc5";
import { CabinType4 } from "./CabinType4";

/**
 * PriceClass
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface PriceClass3 {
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
    Desc?: Array<Desc5>;
    /** CabinType[] */
    CabinType?: Array<CabinType4>;
}

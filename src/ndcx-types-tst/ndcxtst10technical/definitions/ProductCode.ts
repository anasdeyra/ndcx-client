import { ProductDetails4 } from "./ProductDetails4";
import { TariffCodeDetails } from "./TariffCodeDetails";

/**
 * productCode
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface ProductCode {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    companyCode?: string;
    /** AlphaNumericString_Length1To2|xs:string|minLength,maxLength */
    countryCode?: string;
    /** productDetails */
    productDetails?: ProductDetails4;
    /** extensionIdentification[] */
    extensionIdentification?: Array<ProductDetails4>;
    /** tariffCodeDetails[] */
    tariffCodeDetails?: Array<TariffCodeDetails>;
}

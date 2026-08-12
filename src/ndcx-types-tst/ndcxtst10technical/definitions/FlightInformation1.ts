import { ProductDateTime1 } from "./ProductDateTime1";
import { Location1 } from "./Location1";
import { CompanyId2 } from "./CompanyId2";
import { ProductDetail1 } from "./ProductDetail1";
import { AddProductDetail1 } from "./AddProductDetail1";
import { AttributeDetails6 } from "./AttributeDetails6";

/**
 * flightInformation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface FlightInformation1 {
    /** productDateTime */
    productDateTime?: ProductDateTime1;
    /** location[] */
    location?: Array<Location1>;
    /** companyId */
    companyId?: CompanyId2;
    /** AlphaNumericString_Length1To8|xs:string|minLength,maxLength */
    flightOrtrainNumber?: string;
    /** productDetail */
    productDetail?: ProductDetail1;
    /** addProductDetail */
    addProductDetail?: AddProductDetail1;
    /** attributeDetails[] */
    attributeDetails?: Array<AttributeDetails6>;
}

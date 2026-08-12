import { ProductDateTime } from "./ProductDateTime";
import { Location } from "./Location";
import { CompanyId1 } from "./CompanyId1";
import { ProductDetail } from "./ProductDetail";
import { AddProductDetail } from "./AddProductDetail";
import { AttributeDetails2 } from "./AttributeDetails2";

/**
 * flightInformation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface FlightInformation {
    /** productDateTime */
    productDateTime?: ProductDateTime;
    /** location[] */
    location?: Array<Location>;
    /** companyId */
    companyId?: CompanyId1;
    /** AlphaNumericString_Length1To8|xs:string|minLength,maxLength */
    flightOrtrainNumber?: string;
    /** productDetail */
    productDetail?: ProductDetail;
    /** addProductDetail */
    addProductDetail?: AddProductDetail;
    /** attributeDetails[] */
    attributeDetails?: Array<AttributeDetails2>;
}

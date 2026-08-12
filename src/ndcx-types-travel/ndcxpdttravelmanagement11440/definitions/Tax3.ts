import { CollectionPointTax } from "./CollectionPointTax";
import { Country1 } from "./Country1";
import { CountrySubDivision1 } from "./CountrySubDivision1";
import { CurConversion } from "./CurConversion";

/**
 * Tax
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRS_v1`
 */
export interface Tax3 {
    /** xs:decimal */
    Amount?: number;
    /** TaxCodeType|TaxCodeContentType */
    TaxCode?: string;
    /** TaxTypeCodeType|TaxTypeContentType */
    TaxTypeCode?: string;
    /** TaxQualifierCodeType|xs:token */
    QualifierCode?: string;
    /** TextType|xs:string */
    DescText?: string;
    /** xs:decimal */
    FiledAmount?: number;
    /** TaxCodeType|TaxCodeContentType */
    FiledTaxCode?: string;
    /** IndType|xs:boolean */
    ApproximateInd?: boolean;
    /** IndType|xs:boolean */
    CollectionInd?: boolean;
    /** IndType|xs:boolean */
    RefundInd?: boolean;
    /** CodeType|xs:token */
    AppTypeCode?: string;
    /** TaxCodeType|TaxCodeContentType */
    AdditionalTaxCode?: string;
    /** TaxCodeType|TaxCodeContentType */
    AdditionalFiledTaxCode?: string;
    /** CollectionPointTax[] */
    CollectionPointTax?: Array<CollectionPointTax>;
    /** Country */
    Country?: Country1;
    /** CountrySub-Division */
    "CountrySub-Division"?: CountrySubDivision1;
    /** CurConversion */
    CurConversion?: CurConversion;
}

import { CollectionPointTax4 } from "./CollectionPointTax4";
import { Country8 } from "./Country8";
import { CountrySubDivision5 } from "./CountrySubDivision5";
import { CurConversion4 } from "./CurConversion4";

/**
 * Tax
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface Tax13 {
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
    CollectionPointTax?: Array<CollectionPointTax4>;
    /** Country */
    Country?: Country8;
    /** CountrySub-Division */
    "CountrySub-Division"?: CountrySubDivision5;
    /** CurConversion */
    CurConversion?: CurConversion4;
}

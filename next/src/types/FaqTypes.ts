export interface FAQComponentProps {
    category: FAQItem['category']
    subcategory?: FAQItem['subcategory']
}

export interface FAQItem {
    heading: string
    category: string
    subcategory: string
    content: string
}
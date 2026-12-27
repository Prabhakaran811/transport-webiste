export const brand=process.env.NEXT_PUBLIC_BUSINESS_NAME||'Shiftline'
export const phone=(process.env.NEXT_PUBLIC_WHATSAPP||'').replace(/\D/g,'')
export const url=process.env.NEXT_PUBLIC_SITE_URL||'http://localhost:3000'
export const whatsapp='https://wa.me/'+phone+'?text='
export const types=['Corporate employee transport','IT pickup and drop','Weekend trip','Outstation trip','Airport transfer','Private cab']

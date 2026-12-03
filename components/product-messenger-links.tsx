import Image from 'next/image'

type Props = { telegram?: string; viber?: string }

export function ProductMessengerLinks({ telegram, viber }: Props) {
  const channels = [
    { id: 'telegram', label: 'Telegram', href: telegram },
    { id: 'viber', label: 'Viber', href: viber },
  ]

  return (
    <section className="product-messengers" aria-labelledby="product-messengers-title">
      <h2 id="product-messengers-title"><strong>Є запитання?</strong> Напишіть нам у:</h2>
      <div className="product-messenger-actions">
        {channels.map(({ id, label, href }) => {
          const content = <>
            <Image src={`https://thesvg.org/icons/${id}/default.svg`} width={20} height={20} alt="" unoptimized />
            {label}
          </>
          return href ? (
            <a key={id} className="product-messenger-action" data-channel={id} href={href}>{content}</a>
          ) : (
            <button key={id} type="button" className="product-messenger-action" data-channel={id} disabled aria-describedby="product-messengers-status">{content}</button>
          )
        })}
      </div>
      <p>Або зателефонуйте: <strong className="whitespace-nowrap text-foreground">(XXX) XXX-XX-XX</strong></p>
      {(!telegram || !viber) && <p id="product-messengers-status">{!telegram && !viber ? 'Посилання на чати ще не додано.' : `Посилання на ${telegram ? 'Viber' : 'Telegram'} ще не додано.`}</p>}
    </section>
  )
}

export default function LeftSide ({active, onChange}) {
    return (
        <section className={'leftSide'}>
            <button
                className={active === 'games' ? 'active' : ''}
                onClick={() => onChange('games')}
            >Games</button>
            <button
                className={active === 'settings' ? 'active' : ''}
                onClick={() => onChange('settings')}
            >Settings</button>
        </section>
    )
}
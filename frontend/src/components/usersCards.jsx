import React from 'react'

const UsersCards = (props) => {
    const { name, profilePic, isSelected, onSelect } = props;

    return (
        <div>
            <button
                type="button"
                onClick={onSelect}
                className={`flex w-full items-center gap-3 rounded-xl p-3 text-left transition ${isSelected
                    ? 'bg-violet-500/20 text-white'
                    : 'text-slate-300 hover:bg-white/5'
                    }`}
            >
                {profilePic ?
                    <img src={profilePic ?? ''} alt='profilePic'
                        className="grid size-9 place-items-center rounded-full bg-violet-500/30 text-sm font-semibold"
                    /> : <div className="grid size-10 place-items-center rounded-full bg-violet-500 font-bold">
                        {name[0]}
                    </div>}
                <span>{name}</span>
            </button>
        </div>
    )
}

export default UsersCards
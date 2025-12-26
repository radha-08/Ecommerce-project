import React, { createContext, useContext, useState } from "react";

const ToastContext = createContext();

export function useToast(){
  return useContext(ToastContext);
}

export default function ToastManager({ children }){
  const [toasts, setToasts] = useState([]);
  const show = (msg, variant='success', timeout=3000) => {
    const id = Date.now()+Math.random();
    setToasts(t=>[...t,{id,msg,variant}]);
    setTimeout(()=> setToasts(t=>t.filter(x=>x.id!==id)), timeout);
  };

  const remove = (id) => setToasts(t=>t.filter(x=>x.id!==id));

  return (
    <ToastContext.Provider value={{ show }}>
      {children}
      <div style={{position:'fixed', right:20, top:20, zIndex:1050}}>
        {toasts.map(t => {
          const icon = t.variant === 'success' ? 'bi-check-circle-fill' : t.variant === 'danger' ? 'bi-exclamation-triangle-fill' : 'bi-info-circle-fill';
          return (
            <div key={t.id} className={`toast show text-white bg-${t.variant} mb-2`} role="alert" aria-live="assertive">
              <div className="toast-body"><i className={`bi ${icon} me-2`}></i>{t.msg} <button className="btn-close btn-close-white ms-2" onClick={()=>remove(t.id)}></button></div>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

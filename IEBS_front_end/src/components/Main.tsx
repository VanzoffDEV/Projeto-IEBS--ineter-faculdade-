import {type ReactNode } from "react";

interface Mainprops{
    title?: string;
    subtitle?: string;
    badge?:string;
    children:ReactNode;
}

export function Main({title,subtitle,badge,children}:Mainprops){
    return(
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
      {(title || subtitle || badge) && (
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            {title && (
              <h1 className="text-2xl font-bold tracking-tight text-white">
                {title}
              </h1>
            )}
            {subtitle && (
              <p className="mt-1 text-sm text-slate-400">{subtitle}</p>
            )}
          </div>

          {badge && (
            <span className="inline-flex w-fit items-center rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-xs font-medium text-slate-300">
              {badge}
            </span>
          )}
        </div>
      )}

      {children}
    </main>
    );
}
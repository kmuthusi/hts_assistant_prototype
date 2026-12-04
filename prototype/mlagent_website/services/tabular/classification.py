"""Small compatibility shim required by the supplied serialized pipeline.

The function is intentionally limited to the artifact's frozen schema. It is
not a general-purpose preprocessing utility.
"""

def _manual_preprocessor(df, num_imputer, cat_imputer, numerical_columns,
                         categorical_columns, feature_names):
    import pandas as pd

    out = df.copy()
    if numerical_columns:
        out[numerical_columns] = num_imputer.transform(out[numerical_columns])
    if categorical_columns:
        out[categorical_columns] = cat_imputer.transform(out[categorical_columns])
    for col in categorical_columns:
        out[col] = out[col].fillna("__missing__").astype(str)
    encoded = pd.get_dummies(out, columns=categorical_columns, dtype=float)
    return encoded.reindex(columns=feature_names, fill_value=0.0)
